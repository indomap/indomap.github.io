import {validStops,tempos} from './tour-path.js';
import {media} from './video-audio.js';

export function project(data={}){
  const track=data?.track;
  const limit=(n,max,fallback=0)=>Number.isFinite(n)?Math.max(0,Math.min(max,n)):fallback;
  return {
    name:String(data?.name||'Tur sendiri').slice(0,60),
    stops:validStops(data?.stops),
    tempo:Object.hasOwn(tempos,data?.tempo)?data.tempo:'sedang',
    shape:['1:1','9:16','16:9'].includes(data?.shape)?data.shape:'Layar',
    way:data?.way==='live'?'live':'render',fps:data?.fps==='60'?'60':'30',uhd:data?.uhd===true,
    track:typeof track?.id==='string'?{id:track.id,name:String(track.name).slice(0,60),
      volume:limit(track.volume,1,1),delay:limit(track.delay,3600),fade:limit(track.fade,30)}:null
  };
}

export async function downloadProject(data){
  let audio;
  if(data.track){
    const blob=await media(data.track.id);
    audio=await new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=()=>reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }
  const url=URL.createObjectURL(new Blob([JSON.stringify({...data,audio})],{type:'application/json'}));
  const a=document.createElement('a');
  a.download=data.name+'.json';a.href=url;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
export async function loadProject(file){
  if(file.size>36e6)throw Error('Maksimum 36 MB');
  const data=JSON.parse(await file.text()),clean=project(data);
  if(!Array.isArray(data?.stops)||clean.stops.length!==data.stops.length)throw Error('Format proyek');
  if(clean.track){
    if(typeof data.audio!=='string'||!/^data:audio\/[^,]+;base64,/.test(data.audio))throw Error('Audio');
    clean.track.id=crypto.randomUUID();
    await media(clean.track.id,await (await fetch(data.audio)).blob());
  }
  return clean;
}
