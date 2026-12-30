import {loadOverview,tileUrl,restoreGrades} from './metro.js';
import {dataUrl} from './data-base.js';
import {decodeJakpus,ll} from './jakpus.js';
import {plane,WIDE,CELL,SQUARE} from './relief.js';
import {binaryCache,decoder} from './leaflet-performance.js';
import {decodeFlyovers} from './flyovers.js';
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

const flat=()=>0;
// Keep neighbouring 256 m grids continuous at tile edges, including negative coordinates.
export function elevation(wide,fine){
  return (x,z)=>{
    const i=Math.floor(x/SQUARE),j=Math.floor(-z/SQUARE);
    const grid=fine.get(i)?.get(j);
    return (grid&&plane(grid,x,-z))??plane(wide,x,-z)??0;
  };
}
function terrain(wide,view,range,request,bytes,decode){
  const fine=new Map(),keys=[];
  if(view.height<60000){
    const r=Math.min(range,SQUARE);
    for(let i=Math.floor((view.x-r)/SQUARE);i<=Math.floor((view.x+r+CELL)/SQUARE);i++){
      for(let j=Math.floor((-view.z-r)/SQUARE);j<=Math.floor((-view.z+r+CELL)/SQUARE);j++){
        const name=i+'_'+j;
        if(!wide.squares.has(name))continue;
        const url=dataUrl('assets/relief/'+name+'.bin.gz');
        const heights=request(url,async s=>decode.read(await bytes(url,s,true),'square'));
        if(!heights)continue;
        keys.push(name);
        if(!fine.has(i))fine.set(i,new Map());
        fine.get(i).set(j,{x:i*SQUARE,n:j*SQUARE,cell:CELL,width:128,height:128,heights});
      }
    }
  }
  // Each source square omits its last row and column. Borrow them from the
  // adjoining squares, falling back to the coarse grid at coverage boundaries.
  for(const [i,column] of fine)for(const [j,grid] of column){
    const padded=new Float32Array(129*129);
    for(let y=0;y<128;y++)padded.set(grid.heights.subarray(y*128,y*128+128),y*129);
    function edge(x,y){
      const other=fine.get(i+(x>>7))?.get(j+(y>>7));
      padded[y*129+x]=other?.heights[(y%128)*other.width+x%128]??plane(wide,grid.x+x*CELL,grid.n+y*CELL)??0;
    }
    for(let k=0;k<128;k++){edge(k,128);edge(128,k);}
    edge(128,128);
    grid.heights=padded;grid.width=grid.height=129;
  }
  const height=elevation(wide,fine);
  height.key='wide:'+keys.join('|');
  return height;
}

// Each layer owns its requests. A pan keeps overlapping tiles and cancels obsolete ones.
export function mapData(base,refresh,report){
  const active=new Map(),cache=binaryCache(),decode=decoder(),controller=new AbortController();
  const {signal}=controller;
  const state={land:[],tiles:[],models:[],height:()=>0};
  async function bytes(path,signal,retain=false){
    if(retain){
      const saved=cache.take(path);
      if(saved){
        active.get(path).raw=saved;
        return saved;
      }
    }
    const response=await fetch(new URL(path,base),{signal});
    if(!response.ok)throw Error('HTTP '+response.status+' '+path);
    const raw=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    if(retain&&!signal.aborted)active.get(path).raw=raw;
    return raw;
  }
  const ready=Promise.all([loadOverview('metro',signal,base),loadOverview('java',signal,base)])
    .then(([metro,java])=>{
      state.land=[area(metro),...java.regions.map(area)];
      state.overview=[java,metro].map(({grid,mask})=>({grid,mask}));
    });
  function select(view,options,quality){
    cache.resize(quality.cache*1048576);

    const wanted=new Set(),range=Math.hypot(view.width,view.height)*.68+120;
    function request(key,read){
      wanted.add(key);
      if(!active.has(key)){
        const job=new AbortController();
        active.set(key,job);
        read(job.signal).then(value=>{
          if(job.signal.aborted)return;
          job.value=value;
          refresh();
        }).catch(error=>{
          if(job.signal.aborted)return;
          job.raw=null;
          report('tileerror',error);
        });
      }
      return active.get(key).value;
    }
    state.tiles=[];state.models=[];state.core=null;
    const wide=options.terrain&&request('height',async s=>{
      const grid=await decode.read(await bytes(dataUrl('data/relief.bin.gz'),s),'wide');
      grid.cell=WIDE;
      grid.squares=new Set(grid.squares.map(pair=>pair.join('_')));
      return grid;
    });
    state.height=wide?terrain(wide,view,range,request,bytes,decode):flat;
    state.terrainKey=state.height.key??'flat';
    state.flyovers=state.grades=null;
    if(options.roads&&view.height<6000&&Math.hypot(view.x,view.z)<range+140000){
      const json=async(url,s)=>JSON.parse(new TextDecoder().decode(await bytes(url,s)));
      state.grades=request('grades',async s=>restoreGrades(await json(dataUrl('data/grades.bin.gz'),s)));
      state.flyovers=request('flyovers',async s=>decodeFlyovers(await json(dataUrl('data/flyovers.bin.gz'),s)));
    }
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
      for(const {entry,folder} of candidates.sort((a,b)=>a.d-b.d).slice(0,quality.tiles)){
        const url=tileUrl(folder?{...entry,folder}:entry);
        const tile=request(url,async s=>{
          const result=await decode.read(await bytes(url,s,true),'tile',entry.count);
          result.id=entry.id;
          return result;
        });
        if(tile)state.tiles.push(tile);
      }
      if(Math.hypot(view.x,view.z)<range+8500){
        state.core=request('core',async s=>decodeJakpus(new Uint8Array(await bytes(dataUrl(capital+'jakarta-pusat/map/core.bin.gz'),s))));
        if(options.landmarks&&view.height<5000){
          const manifest=request('manifest',async s=>{
            const response=await fetch(new URL(dataUrl(capital+'landmarks.json'),base),{signal:s});
            if(!response.ok)throw Error('Jakarta landmarks '+response.status);
            return response.json();
          });
          const near=[];
          for(const [i,j,layers] of manifest??[]){
            const x=east+i*768,z=-north+j*768,d=Math.hypot(view.x-x,view.z-z);
            if(d<range+560)near.push({x,z,d,i,j,layers});
          }
          for(const {x,z,d,i,j,layers} of near.sort((a,b)=>a.d-b.d).slice(0,quality.details)){
            const detail=view.height<1800&&d<range+250&&quality.name!=='low';
            for(const k of layers.replace('b','').replace('d',detail?'d':'c')){
              const key=k+i+'_'+j;
              const url=dataUrl('assets/landmarks/'+key+'.bin.gz');
              const buffer=request(url,async s=>{
                await MeshoptDecoder.ready;
                return bytes(url,s,true);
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
          const detail=view.height<2400&&quality.name!=='low';
          if(site?.draw)state.models.push({...site,key:site.id+':'+detail,build:()=>destination(site,detail)});
        }
      }
    }
    for(const [key,job] of active)if(!wanted.has(key)){
      if(job.raw)cache.put(key,job.raw);
      job.abort();active.delete(key);
    }
    return state;
  }
  return {ready,select,dispose(){
    controller.abort();decode.dispose();cache.resize(0);
    for(const job of active.values())job.abort();
    active.clear();
  }};
}
