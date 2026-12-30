// Phase 7. Audit the source blocks, then distinguish replacements by fitSites.
import {readFileSync,writeFileSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
import {mapPath} from '../src/data-base.js';
import {decodeTile} from '../src/metro.js';
import {smallFile,smallBlocks} from '../src/small-houses.js';
import {urbanRegion} from '../src/city.js';
import {lookOf} from '../src/houses.js';
import {prepareNetwork} from '../src/transit.js';
import {siteCatalog,fitSites} from '../src/models/sites.js';
import {airfields} from '../src/models/java-airfields.js';
import fields from '../src/models/airfields.json' with {type:'json'};
import airports from '../src/models/transport/airport.json' with {type:'json'};
import {cgkPoint,strips,angle} from '../src/cgk-layout.js';
import {regional} from './all-models.mjs';
import {overviews} from './small-house-tiles.mjs';

const read=path=>gunzipSync(readFileSync(mapPath(path)));
const {sites}=siteCatalog(prepareNetwork(JSON.parse(read('data/transit.bin.gz'))));
await regional(sites);
const lanes=[];
function lane(id,x,z,a,length,width){
  const c=Math.cos(a),s=Math.sin(a);
  lanes.push({id,x,z,r:length/2+width,hit:(u,v)=>
    Math.abs((u-x)*c-(v-z)*s)<length/2&&Math.abs((u-x)*s+(v-z)*c)<width/2});
}
for(const {code,x,z,strips} of fields)for(const [line,width] of strips){
  for(let i=2;i<line.length;i+=2){
    const dx=line[i]-line[i-2],dz=line[i+1]-line[i-1];
    lane(code,x+line[i]-dx/2,z+line[i+1]-dz/2,Math.atan2(-dz,dx),Math.hypot(dx,dz),width);
  }
}
for(const f of airfields)lane(f.iata,f.x,f.z,f.angle,f.length,40);
for(const [id,f] of Object.entries(airports))lane(id,f.x,f.z,f.angle,f.length,40);
const halim=sites.find(s=>s.id==='halimStrip');
lane('HLP',halim.x,halim.z,halim.angle,2920,47);
const bali=sites.find(s=>s.id==='ngurahRai');
const cos=Math.cos(bali.angle),sin=Math.sin(bali.angle);
lane('DPS',bali.x+130*cos+485*sin,bali.z-130*sin+485*cos,bali.angle,2980,65);
for(const strip of Object.values(strips))lane('CGK',...cgkPoint(strip.x,strip.z),angle,strip.length,60);

const smallCache=new Map();
function houses(e,tile){
  if(!lookOf(e)||!urbanRegion(e))return new Int16Array();
  const name=smallFile(e);
  if(!smallCache.has(name)){
    if(smallCache.size>=48)smallCache.delete(smallCache.keys().next().value);
    smallCache.set(name,new Uint8Array(read('assets/small-houses/'+name+'.bin.gz')));
  }
  return smallBlocks(smallCache.get(name),e,tile);
}

const reports=new Map(),examples=new Map();
const types=['overlap','duplicate','road','rail','water','runway','runwayRemaining','landmark','landmarkRemaining'];
const cell=(i,j)=>i*1000000+j;
async function load(e){
  const path=mapPath('assets/'+e.folder+'/metro-'+e.id+'.bin.gz');
  return [e,path,await readFile(path)];
}
function audit(e,path,compressed){
  const [,province,slug]=path.split('/');
  const key=province+'/'+slug;
  if(!reports.has(key))reports.set(key,{province,slug,tiles:0,main:0,small:0,...Object.fromEntries(types.map(t=>[t,0]))});
  const report=reports.get(key);
  report.tiles++;
  const raw=gunzipSync(compressed),end=4+raw.readUInt32LE();
  const tile=decodeTile(JSON.parse(raw.toString('utf8',4,end)),raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),end,e.count);
  const small=houses(e,tile),main=tile.blocks,n=(main.length+small.length)/6;
  if(!n)return;
  report.main+=main.length/6;
  report.small+=small.length/6;
  const blocks=new Int16Array(n*6);
  blocks.set(main);blocks.set(small,main.length);
  const [x0,y0,x1,y1]=e.bounds;
  const nearby=sites.filter(({bounds:b})=>b.max.x>=x0-160&&b.min.x<=x1+160&&b.max.z>=-y1-160&&b.min.z<=-y0+160);
  const models=nearby.filter(s=>!s.id.startsWith('airport')&&!s.id.endsWith('Strip')&&typeof s.contains==='function');
  const runways=lanes.filter(f=>f.x+f.r>=x0&&f.x-f.r<=x1&&f.z+f.r>=-y1&&f.z-f.r<=-y0);
  let remaining;
  if(nearby.length||runways.length){
    const copy={...tile,blocks};
    fitSites(copy,nearby);
    if(copy.blocks.length!==blocks.length){
      remaining=new Set();
      for(let i=0;i<copy.blocks.length;i+=6)remaining.add(cell(copy.blocks[i],copy.blocks[i+1]));
    }
  }
  const xx=new Float64Array(n),yy=new Float64Array(n),grid=new Map();
  const flags=new Uint8Array(n);
  function record(t,i,id=''){
    report[t]++;
    const k=key+'/'+t;
    if(!examples.has(k))examples.set(k,{province,slug,type:t,tile:e.id,index:i<e.count?i:i-e.count,layer:i<e.count?'main':'small',
      lon:(106.83514670871315+xx[i]/110672.82753326274).toFixed(7),
      lat:(-6.181184035345233+yy[i]/110540).toFixed(7),id});
  }
  for(let i=0;i<n;i++){
    const k=i*6,x=xx[i]=tile.x+blocks[k]/2,y=yy[i]=tile.y+blocks[k+1]/2;
    const gx=Math.floor(x/32),gy=Math.floor(y/32);
    for(let u=Math.floor((x-4)/32);u<=Math.floor((x+4)/32);u++)
      for(let v=Math.floor((y-4)/32);v<=Math.floor((y+4)/32);v++){
        const list=grid.get(cell(u,v));
        if(!list)continue;
        for(const j of list){
          const dx=x-xx[j],dy=y-yy[j],dist=dx*dx+dy*dy,l=j*6;
          if(dist>16)continue;
          const a=Math.min(blocks[k+2],blocks[k+3]),b=Math.max(blocks[k+2],blocks[k+3]);
          const c=Math.min(blocks[l+2],blocks[l+3]),d=Math.max(blocks[l+2],blocks[l+3]);
          if(dist*64<Math.min(a,c)**2){
            record('overlap',i,j);
            if(dist<=1&&Math.min(a,c)>=.9*Math.max(a,c)&&Math.min(b,d)>=.9*Math.max(b,d))record('duplicate',i,j);
          }
        }
      }
    const bucket=cell(gx,gy);
    if(!grid.has(bucket))grid.set(bucket,[]);
    grid.get(bucket).push(i);
    const visible=!remaining||remaining.has(cell(blocks[k],blocks[k+1]));
    for(const f of runways)if(f.hit(x,-y)){
      record('runway',i,f.id);
      if(visible)record('runwayRemaining',i,f.id);
      break;
    }
    for(const s of models)if(s.contains(x,-y)){
      record('landmark',i,s.id);
      if(visible)record('landmarkRemaining',i,s.id);
      break;
    }
  }
  function visit(a,b,c,d,fn){
    for(let u=Math.floor(a/32);u<=Math.floor(c/32);u++)
      for(let v=Math.floor(b/32);v<=Math.floor(d/32);v++){
        const list=grid.get(cell(u,v));
        if(list)for(const i of list)fn(i);
      }
  }
  for(const [cls,line] of tile.roads){
    if(cls>7)continue;
    const bit=cls===7?2:1;
    for(let j=2;j<line.length;j+=2){
      const x=line[j-2],y=line[j-1],u=line[j],v=line[j+1],dx=u-x,dy=v-y,len=dx*dx+dy*dy;
      if(!len)continue;
      visit(Math.min(x,u)-1.5,Math.min(y,v)-1.5,Math.max(x,u)+1.5,Math.max(y,v)+1.5,i=>{
        if(flags[i]&bit)return;
        const a=xx[i]-x,b=yy[i]-y,t=Math.min(1,Math.max(0,(a*dx+b*dy)/len));
        if((a-t*dx)**2+(b-t*dy)**2<=2.25){
          flags[i]|=bit;
          record(bit===1?'road':'rail',i,cls);
        }
      });
    }
  }
  for(const ring of tile.water){
    if(ring.length<6)continue;
    let a=Infinity,b=Infinity,c=-Infinity,d=-Infinity;
    for(let j=0;j<ring.length;j+=2){
      a=Math.min(a,ring[j]);b=Math.min(b,ring[j+1]);c=Math.max(c,ring[j]);d=Math.max(d,ring[j+1]);
    }
    visit(a,b,c,d,i=>{
      if(flags[i]&4)return;
      let hit=false;
      for(let j=0,k=ring.length-2;j<ring.length;k=j,j+=2){
        if((ring[j+1]>yy[i])!==(ring[k+1]>yy[i])&&
          xx[i]<(ring[k]-ring[j])*(yy[i]-ring[j+1])/(ring[k+1]-ring[j+1])+ring[j])hit=!hit;
      }
      if(hit){flags[i]|=4;record('water',i);}
    });
  }
}
const entries=overviews();
console.log(entries.length,sites.length,lanes.length);
for(let i=0;i<entries.length;i+=128){
  const batch=await Promise.all(entries.slice(i,i+128).map(load));
  for(const args of batch)audit(...args);
  if(i%4096===0)console.log(i,entries[i].id);

}
for(const [name,map] of [['geometry',reports],['samples',examples]]){
  const rows=[...map].sort(([a],[b])=>a.localeCompare(b)).map(([,r])=>r);
  writeFileSync('docs/quality-'+name+'.csv',[Object.keys(rows[0]),...rows.map(Object.values)].map(r=>r.join(',')).join('\n')+'\n');
}
