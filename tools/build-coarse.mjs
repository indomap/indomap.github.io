// The coarse version of every detail tile of the landmarks: only the triangles
// that are at least 40 cm high. That keeps walls and roofs and drops frames and
// mullions, which a view from further away cannot show.
//
//     node tools/build-coarse.mjs
//
// Run it again after a file regions/*/*/map/landmarks/d*.bin.gz changes.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { gunzipSync, gzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';

import catalog from '../src/map-files.json' with {type:'json'};
const STRIDE=16;
export const LEAST=.4;
// Metres of one step of the 16-bit coordinates, see tileScale in src/details.js.
const STEP=[1/48,1/64,1/48];

// Height of a triangle above its longest side, in metres.
export function thickness(p,a,b,c){
  const side=(s,t)=>STEP.map((k,i)=>(p[t+i]-p[s+i])*k);
  const u=side(a,b),v=side(a,c),w=side(b,c);
  const area=Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]);
  return area/Math.max(Math.hypot(...u),Math.hypot(...v),Math.hypot(...w),1e-9);
}

export function coarse(raw){
  const head=new DataView(raw.buffer,raw.byteOffset),[count,size,vb,ib]=[0,4,8,12].map(at=>head.getUint32(at,true));
  const bytes=new Uint8Array(count*STRIDE),index=new Uint32Array(size);
  MeshoptDecoder.decodeVertexBuffer(bytes,count,STRIDE,raw.subarray(16,16+vb));
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(index.buffer),size,4,raw.subarray(16+vb,16+vb+ib));
  const p=new Int16Array(bytes.buffer),keep=[];
  for(let i=0;i<size;i+=3)if(thickness(p,index[i]*8,index[i+1]*8,index[i+2]*8)>=LEAST)keep.push(index[i],index[i+1],index[i+2]);
  // A tile of thin parts only stays as it is.
  if(!keep.length)return raw;
  const faces=Uint32Array.from(keep),[order,used]=MeshoptEncoder.reorderMesh(faces,true,true);
  const points=new Uint8Array(used*STRIDE);
  for(let i=0;i<count;i++)if(order[i]!==0xffffffff)points.set(bytes.subarray(i*STRIDE,(i+1)*STRIDE),order[i]*STRIDE);
  const v=MeshoptEncoder.encodeVertexBuffer(points,used,STRIDE),f=MeshoptEncoder.encodeIndexBuffer(new Uint8Array(faces.buffer),faces.length,4);
  const out=new Uint8Array(16+v.length+f.length),view=new DataView(out.buffer);
  [used,faces.length,v.length,f.length].forEach((n,i)=>view.setUint32(i*4,n,true));
  out.set(v,16);out.set(f,16+v.length);
  return out;
}

if(import.meta.url===pathToFileURL(process.argv[1]).href){
  await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready]);
  let before=0,after=0;
  for(const path of Object.keys(catalog).filter(path=>path.endsWith('/landmarks/'))){
    const DIR=new URL('../'+path,import.meta.url);
    for(const name of readdirSync(DIR).filter(n=>/^d.*\.bin\.gz$/.test(n))){
    const packed=readFileSync(new URL(name,DIR)),small=gzipSync(coarse(gunzipSync(packed)),{level:9});
    writeFileSync(new URL('c'+name.slice(1),DIR),small);
    before+=packed.length;after+=small.length;
    }
  }
  console.log(`Versi ringkas petak kerinci: ${(after/1e6).toFixed(1)} dari ${(before/1e6).toFixed(1)} MB`);
}
