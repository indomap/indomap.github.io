import {loadOverview,loadTile} from './metro.js';
import {dataUrl} from './data-base.js';
import {decodeJakpus,ll} from './jakpus.js';
import {decodeHeights,plane,WIDE} from './relief.js';
import regional from './models/regions.json' with {type:'json'};
import {shared} from './models/regions-shared.js';
import {attach} from './models/regional-models.js';
import {destination} from './models/destinations.js';
import {decodeTile,tileScale} from './details.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import * as T from 'three';

const capital='regions/special-capital-region-of-jakarta/';
const [east,north]=ll(106.82752125,-6.1836195);
const distance=({x,z},[w,s,e,n])=>Math.hypot(Math.max(w-x,0,x-e),Math.max(s+z,0,-z-n));

function area({id,land,folder,tiles}){
  const bounds=[Infinity,Infinity,-Infinity,-Infinity],path=new Path2D();
  for(const ring of land){
    for(let i=0;i<ring.length;i+=2){
      const x=ring[i],n=ring[i+1];
      bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],n);
      bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],n);
      if(i)path.lineTo(x,-n);else path.moveTo(x,-n);
    }
    path.closePath();
  }
  return {id,bounds,path,folder,tiles};
}

function elevation(buffer){
  const length=new DataView(buffer).getUint32(0,true);
  const {width,height,west,south}=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,length)));
  const heights=decodeHeights(new Uint8Array(buffer,4+length,width*height*2),width,height);
  const grid={width,height,x:west,n:south,cell:WIDE,heights};
  return (x,z)=>plane(grid,x,-z)??0;
}

// Each layer owns its requests. A pan keeps overlapping tiles and cancels obsolete ones.
export function mapData(base,refresh,report){
  const active=new Map(),controller=new AbortController();
  const {signal}=controller;
  const state={land:[],tiles:[],models:[],height:()=>0};
  async function bytes(path,signal){
    const response=await fetch(new URL(dataUrl(path),base),{signal});
    if(!response.ok)throw Error('HTTP '+response.status+' '+path);
    return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  }
  const ready=Promise.all([loadOverview('metro',signal,base),loadOverview('java',signal,base)])
    .then(([metro,java])=>{
      state.land=[area(metro),...java.regions.map(area)];
      state.overview=[java,metro].map(({grid,mask})=>({grid,mask}));
    });
  function select(view,options){
    const wanted=new Set(),range=Math.hypot(view.width,view.height)/2+220;
    function request(key,read){
      wanted.add(key);
      if(!active.has(key)){
        const job=new AbortController();
        active.set(key,job);
        read(job.signal).then(value=>{
          if(job.signal.aborted)return;
          job.value=value;
          refresh();
        }).catch(error=>{if(!job.signal.aborted)report('tileerror',error);});
      }
      return active.get(key).value;
    }
    state.tiles=[];state.models=[];state.core=null;
    state.height=options.terrain&&request('height',async s=>elevation(await bytes('data/relief.bin.gz',s)))||(()=>0);
    const candidates=[];
    if(view.height<16000){
      for(const region of state.land){
        if(distance(view,region.bounds)>range)continue;
        const entries=region.tiles??request(region,async s=>
          (await loadOverview('metro-'+region.id,s,base)).tiles);
        for(const entry of entries??[]){
          const d=distance(view,entry.bounds);
          if(d<=range)candidates.push({entry,d,folder:region.folder});
        }
      }
      for(const {entry,folder} of candidates.sort((a,b)=>a.d-b.d).slice(0,24)){
        const tile=request(entry,s=>loadTile(folder?{...entry,folder}:entry,s,base));
        if(tile)state.tiles.push(tile);
      }
      if(Math.hypot(view.x,view.z)<range+8500){
        state.core=request('core',async s=>decodeJakpus(new Uint8Array(await bytes(capital+'jakarta-pusat/map/core.bin.gz',s))));
        if(options.landmarks&&view.height<5000){
          const manifest=request('manifest',async s=>{
            const response=await fetch(new URL(capital+'landmarks.json',base),{signal:s});
            if(!response.ok)throw Error('Jakarta landmarks '+response.status);
            return response.json();
          });
          const near=[];
          for(const [i,j,layers] of manifest??[]){
            const x=east+i*768,z=-north+j*768,d=Math.hypot(view.x-x,view.z-z);
            if(d<range+560)near.push({x,z,d,i,j,layers});
          }
          for(const {x,z,i,j,layers} of near.sort((a,b)=>a.d-b.d).slice(0,12)){
            for(const k of layers.replace('b','')){
              const key=k+i+'_'+j;
              const buffer=request(key,async s=>{
                await MeshoptDecoder.ready;
                return bytes('assets/landmarks/'+key+'.bin.gz',s);
              });
              if(buffer)state.models.push({key,x,z,build(){
                const geometry=decodeTile(buffer,false);
                const colors=geometry.attributes.color,c=new T.Color();
                for(let i=0;i<colors.count;i++){
                  c.fromBufferAttribute(colors,i).convertSRGBToLinear();
                  colors.setXYZ(i,c.r,c.g,c.b);
                }
                const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
                mesh.scale.copy(tileScale);
                return mesh;
              }});
            }
          }
        }
      }
      if(options.landmarks)for(const region of regional){
        const near=region.landmarks.filter(p=>Math.hypot(p.x-view.x,p.z-view.z)<range+Math.max(p.w,p.d));
        if(!near.length)continue;
        const sites=request(region,async()=>{
          const {default:start}=await import(new URL(region.file,base).href);
          const sites=region.landmarks.map(p=>({...p}));
          attach(start(name=>shared[name]).rows,sites);
          return sites;
        });
        for(const p of near){
          const site=sites?.find(s=>s.id===p.id);
          if(site?.draw)state.models.push({...site,key:site.id,build:()=>destination(site,true)});
        }
      }
    }
    for(const [key,job] of active)if(!wanted.has(key)){job.abort();active.delete(key);}
    return state;
  }
  return {ready,select,dispose(){
    controller.abort();
    for(const job of active.values())job.abort();
    active.clear();
  }};
}
