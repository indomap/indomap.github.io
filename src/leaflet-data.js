import {treePositions} from './diorama-trees.js';
import {siteCatalog} from './models/sites.js';
import {venueBuilding} from './models/venues.js';
import {middle,roundabout,clearBasin} from './models/bundaran-hi.js';
import {clearGrounds} from './models/pertamina.js';
import {officeSteps,clearLots} from './details.js';
import {fuelLots} from './models/fuel.js';
import {loadInfrastructure,lotIndex,diningLots} from './infrastructure.js';
import {railNetwork} from './leaflet-rail.js';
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
import {buildCampus,pgnOrigin,replacePgnBlocks} from './models/pgn.js';
import {landmarkMaterial,parcelMaterial} from './shaders.js';
import {decodeTile,tileScale,tileMaterial,packCoverage} from './details.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import * as T from 'three';

const regionalIds=new Set(regional.flatMap(r=>r.landmarks.map(p=>p.id)));
let sites;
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

    const wanted=new Set(),diagonal=Math.hypot(view.width,view.height);
    const range=diagonal*(view.fov?1.1:.68)+120;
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
          job.failed=true;
          job.raw=null;
          report('tileerror',error);
          if(key==='flyovers')refresh();
        });
      }
      return active.get(key).value;
    }
    state.tiles=[];state.models=[];state.core=null;state.covered=null;state.coverageKey='';
    const wide=options.terrain&&request('height',async s=>{
      const grid=await decode.read(await bytes(dataUrl('data/relief.bin.gz'),s),'wide');
      grid.cell=WIDE;
      grid.squares=new Set(grid.squares.map(pair=>pair.join('_')));
      return grid;
    });
    state.height=wide?terrain(wide,view,range,request,bytes,decode):flat;
    state.terrainKey=state.height.key??'flat';
    state.rail=state.flyovers=state.grades=null;
    state.furniture=state.walks=state.flow=null;
    const local=Math.hypot(view.x,view.z)<range+140000;
    const java=view.x>0&&view.x<1000000&&Math.abs(view.z)<350000;
    if(view.height<6000){
      const json=async(url,s)=>JSON.parse(new TextDecoder().decode(await bytes(url,s)));
      if(local&&options.traffic&&view.height<2200)
        state.flow=request('flow',s=>json(dataUrl('data/traffic.bin.gz'),s));
      if(local&&(options.roads||options.traffic))
        state.grades=request('grades',async s=>restoreGrades(await json(dataUrl('data/grades.bin.gz'),s)));
      if(local&&(options.roads||options.traffic||options.buses))
        state.flyovers=request('flyovers',async s=>decodeFlyovers(await json(dataUrl('data/flyovers.bin.gz'),s)));
      if((local&&(options.trains||options.buses||options.roads))||(java&&options.trains)){
        if(!active.has('flyovers')||state.flyovers||active.get('flyovers').failed||active.has('rail'))
          state.rail=request('rail',async s=>railNetwork(await json(dataUrl('data/transit.bin.gz?v=6'),s),state.flyovers??[]));
      }
      if(local&&options.pedestrians&&view.height<1150)
        state.walks=request('walks',async s=>(await json(dataUrl('data/places.bin.gz'),s))[1]);
      if(local&&options.streetFurniture&&view.height<2600)state.furniture=request('street',async s=>{
        const data=await loadInfrastructure(base,s);
        data.lotsToClear={lots:fuelLots(data.fuel),old:data.cleared};
        data.occupied=lotIndex([...data.lots,...diningLots(data.dining),...data.lotsToClear.lots]);
        data.razed=new Set(data.razed);
        return data;
      });
      if(options.landmarks){
        sites??=siteCatalog({stops:{}}).sites.filter(s=>(s.draw||s.plan)&&!regionalIds.has(s.id));
        for(const s of [...sites,...(state.rail?.stations??[])]){
          const {min,max}=s.bounds;
          if(min.x>view.x+range||max.x<view.x-range||min.z>view.z+range||max.z<view.z-range)continue;
          const fine=view.height<(s.upgrade?1050:2400)&&quality.name!=='low'&&
            (!view.fov||Math.hypot(s.x-view.x,s.z-view.z)<diagonal*.68);
          state.models.push({key:'site:'+s.id+':'+fine,x:s.x,z:s.z,site:s,
            build:()=>s.plan?venueBuilding(s.plan,fine,s.name):destination(s,fine)});
        }
        if(Math.hypot(view.x-middle.x,view.z-middle.z)<range+80)
          state.models.push({...middle,key:'bundaran-hi',build:roundabout});
      }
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
          result.bounds=entry.bounds;
          return result;
        });
        if(tile){
          // Keep cached blocks intact when the landmark switch is turned off.
          const visible={...tile};
          if(options.landmarks)replacePgnBlocks(visible);
          state.tiles.push(visible);
        }
      }
      const [px,pz]=pgnOrigin;
      if(options.landmarks&&Math.hypot(view.x-px,view.z-pz)<range+140){
        const mode=view.height>2400?2:1;
        state.models.push({key:'pgn:'+mode,x:px,z:pz,build:()=>buildCampus(mode)});
      }
      if(Math.hypot(view.x,view.z)<range+8500){
        state.core=request('core',async s=>decodeJakpus(new Uint8Array(await bytes(dataUrl(capital+'jakarta-pusat/map/core.bin.gz'),s))));
        if(state.core&&options.trees&&view.height<3800&&!state.core.groves){
          let seed=7;
          state.core.groves=treePositions(state.core,()=>false,false,
            ()=>((seed=seed*1664525+1013904223>>>0)/4294967296)).pts;
        }
        if(options.landmarks&&view.height<5000){
          const manifest=request('manifest',async s=>{
            const response=await fetch(new URL(dataUrl(capital+'landmarks.json'),base),{signal:s});
            if(!response.ok)throw Error('Jakarta landmarks '+response.status);
            return response.json();
          });
          const coverage=request('coverage',async s=>
            packCoverage(await bytes(dataUrl(capital+'coverage.bin.gz'),s)));
          const resident=new Set();
          const near=[];
          for(const [i,j,layers] of manifest??[]){
            const x=east+i*768,z=-north+j*768,d=Math.hypot(view.x-x,view.z-z);
            if(d<range+560)near.push({x,z,d,i,j,layers});
          }
          for(const {x,z,d,i,j,layers} of near.sort((a,b)=>a.d-b.d).slice(0,quality.details)){
            const detail=view.height<1800&&d<(view.fov?diagonal*.55+500:range+250)&&quality.name!=='low';
            let ready=true;
            for(const k of layers.replace('d',detail?'d':'c')){
              const parcel=k==='b';
              if(parcel&&!options.buildings)continue;
              const key=k+i+'_'+j;
              const url=dataUrl('assets/landmarks/'+key+'.bin.gz');
              const buffer=request(url,async s=>{
                await MeshoptDecoder.ready;
                return bytes(url,s,true);
              });
              if(!buffer&&k!=='d'&&k!=='c')ready=false;
              if(buffer)state.models.push({key:key+(state.furniture?':street':''),x,z,build(){
                const geometry=decodeTile(buffer,parcel),center=new T.Vector3(x,0,z);
                clearGrounds(geometry,center,tileScale,parcel);
                clearBasin(geometry,center,tileScale);
                if(state.furniture)clearLots(geometry,center,tileScale,parcel,state.furniture.lotsToClear);
                for(const step of officeSteps(geometry,center,tileScale,parcel))step();
                const mesh=new T.Mesh(geometry,tileMaterial(parcel?parcelMaterial():landmarkMaterial())[0]);
                mesh.scale.copy(tileScale);
                return mesh;
              }});
            }
            if(ready)resident.add((j+16)*32+i+16);
          }
          if(coverage&&resident.size){
            state.coverageKey=[...resident].sort().join(',');
            state.covered=(x,z)=>{
              // Same 32 x 32 tile atlas and six-metre cells as fallbackMaterial.
              const i=Math.floor(((x-east)/768+16.5)*128),j=Math.floor(((z+north)/768+16.5)*128);
              if(i<0||j<0||i>=4096||j>=4096||!resident.has((j>>7)*32+(i>>7)))return false;
              return !!(coverage[j*512+(i>>3)]&(1<<(i&7)));
            };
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
          const detail=view.height<2400&&quality.name!=='low'&&
            (!view.fov||Math.hypot(p.x-view.x,p.z-view.z)<diagonal*.68+Math.max(p.w,p.d));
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
