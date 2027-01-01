import {decodeTile} from './metro.js';
import {decodeHeights} from './relief.js';

const levels={
  low:   {dpr:1,   texture:1,   tiles:10,details:3, cache:4, actors:48, fps:20,grid:40, shadow:512},
  medium:{dpr:1.25,texture:1.25,tiles:16,details:6, cache:8, actors:96, fps:30,grid:64, shadow:512},
  high:  {dpr:1.5, texture:1.5, tiles:24,details:9, cache:16,actors:180,fps:30,grid:96, shadow:1024},
  ultra: {dpr:2,   texture:2,   tiles:32,details:12,cache:24,actors:300,fps:60,grid:144,shadow:2048}
};
export function profile(quality,width,device=navigator){
  let name=quality;
  if(name==='auto'){
    const limited=device.deviceMemory<=4||device.hardwareConcurrency<=4;
    name=limited?'low':width<=600||device.userAgentData?.mobile?'medium':'high';
  }
  return {...levels[name],name};
}

// Keep a margin for a continuous drag, even after deferring a rebuild.
// Zooming or jumping to a different city always needs a fresh selection.
export function canReuseGround(drawn,view){
  return !!(drawn?.fov&&view.fov&&drawn.width===view.width&&
    Math.abs(drawn.height-view.height)<=view.height*.01&&
    Math.hypot(view.x-drawn.x,view.z-drawn.z)<.38*Math.hypot(view.width,view.height));
}

export function interactionRatio(width,height,dpr){
  return Math.min(dpr,1,Math.max(.5,Math.sqrt(480000/(width*height))));
}

// Only inactive binary payloads count towards this budget. Reuse removes an
// entry from the queue, so a second eviction makes it the most recent one.
export function binaryCache(){
  const entries=new Map();
  let size=0,limit=0;
  function take(key){
    const bytes=entries.get(key);
    if(bytes){entries.delete(key);size-=bytes.byteLength;}
    return bytes;
  }
  function resize(bytes){
    limit=bytes;
    while(size>limit)take(entries.keys().next().value);
  }
  return {take,resize,get size(){return size;},put(key,bytes){
    take(key);
    if(bytes.byteLength>limit)return;
    entries.set(key,bytes);size+=bytes.byteLength;
    resize(limit);
  }};
}

// The same pure decoders run on the page if a host's CSP disallows blob workers.
export function decodePayload(raw,kind,count,tile,heights){
  if(kind==='square')return heights(new Uint8Array(raw),128,128);
  const length=new DataView(raw).getUint32(0,true),offset=4+length;
  const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,4,length)));
  if(kind==='tile')return tile(meta,raw,offset,count);
  const {width,height,west,south,squares}=meta;
  return {width,height,x:west,n:south,squares,heights:heights(new Uint8Array(raw,offset,width*height*2),width,height)};
}

export function decoder(){
  let worker,url,id=0,disabled=false;
  const pending=new Map();
  function stop(){
    worker?.terminate();
    if(url)URL.revokeObjectURL(url);
    worker=url=null;
    disabled=true;
  }
  function fallback(){
    stop();
    for(const job of pending.values())job.local();
    pending.clear();
  }
  function start(){
    const source=`onmessage=({data:{id,raw,kind,count}})=>{
      try{
        const value=(${decodePayload})(raw,kind,count,(${decodeTile}),(${decodeHeights}));
        const array=value.blocks||value.heights||value;
        postMessage({id,value},[array.buffer]);
      }catch(e){postMessage({id,error:e.message});}
    }`;
    url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    worker=new Worker(url);
    worker.onerror=e=>{e.preventDefault();fallback();};
    worker.onmessage=({data:{id,value,error}})=>{
      const job=pending.get(id);
      pending.delete(id);
      if(job)error?job.reject(Error(error)):job.resolve(value);
    };
  }
  return {
    read(raw,kind,count){
      return new Promise((resolve,reject)=>{
        const local=()=>{try{resolve(decodePayload(raw,kind,count,decodeTile,decodeHeights));}catch(e){reject(e);}};
        if(disabled||typeof Worker==='undefined')return local();
        pending.set(++id,{local,resolve,reject});
        try{
          if(!worker)start();
          // Keep the original for re-entry and for a worker denied by CSP.
          worker.postMessage({id,raw,kind,count});
        }catch{fallback();}
      });
    },
    dispose(){
      stop();
      for(const job of pending.values())job.reject(new DOMException('Layer removed','AbortError'));
      pending.clear();
    }
  };
}
