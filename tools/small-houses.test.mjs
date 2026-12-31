import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { smallBlocks, smallFile, smallOf } from '../src/small-houses.js';
import { codeAt, lookOf } from '../src/houses.js';
import { urbanRegion } from '../src/city.js';
import { prefixes, regionOf } from './regions.mjs';
import { overviews } from './small-house-tiles.mjs';

import catalog from '../src/map-files.json' with {type:'json'};
const files=Object.entries(catalog).filter(([dir])=>dir.endsWith('/small-houses/'))
  .flatMap(([,ids])=>ids.split(' ')).filter(id=>/^[a-z]+-/.test(id)).map(id=>id+'.bin.gz');
import { mapPath } from '../src/data-base.js';
import regions from '../src/regions.json' with {type:'json'};
const location=f=>new URL('../'+mapPath('assets/small-houses/'+f),import.meta.url);
for(const r of regions.filter(r=>r.mapFolder))files.push(...readdirSync(new URL('../'+r.mapFolder+'small-houses/',import.meta.url)).filter(f=>!/^([a-z]+)/.test(f)).map(f=>r.id+'-'+f));
const read=name=>new Uint8Array(gunzipSync(readFileSync(location(name+'.bin.gz'))));
const entries=overviews().filter(e=>lookOf(e)&&urbanRegion(e));

test('older tiles around Bogor never fetch small houses with a null prefix',async t=>{
  t.mock.method(globalThis,'fetch',()=>{throw Error('Unexpected network request');});
  const entry={id:'042',bounds:[-8192,-49152,-4096,-45056]};
  assert.equal(smallFile(entry),null);
  assert.equal(await smallOf(entry),null);
  assert.equal(fetch.mock.callCount(),0);
});

test('every tile of the countryside finds its file, and every file its region',()=>{
  const names=new Set(files.map(f=>f.replace('.bin.gz',''))),table=prefixes(),used=new Set();
  for(const e of entries){
    const name=smallFile(e);
    assert.ok(names.has(name),e.id+' '+name);
    used.add(name);
  }
  assert.equal(used.size,names.size);
  assert.ok(files.length<3000);
  for(const f of files){
    const path=mapPath('assets/small-houses/'+f);
    assert.equal(regionOf(path,table),'city-'+path.split('/')[2]);
  }
  const sizes=files.map(f=>readFileSync(location(f)).length),total=sizes.reduce((a,b)=>a+b);
  assert.ok(total<60e6&&Math.max(...sizes)<400000,total+' '+Math.max(...sizes));
});

test('small houses stand in their tile, off the buildings that were there',()=>{
  let count=0,shown=0;
  // Include the Gianyar tiles where the Overture pass added main buildings
  // alongside the separately loaded rural houses.
  const inGianyar=e=>e.folder==='metro-bali'&&mapPath('assets/metro-bali/metro-'+e.id+'.bin.gz').includes('/regency-gianyar/');
  for(const e of entries.filter((e,i)=>i%60===0||inGianyar(e))){
    const raw=gunzipSync(readFileSync(new URL('../'+mapPath('assets/'+(e.folder??'metro')+'/metro-'+e.id+'.bin.gz'),import.meta.url))),end=4+raw.readUInt32LE(),tile=JSON.parse(raw.toString('utf8',4,end));
    const small=smallBlocks(read(smallFile(e)),e,tile);
    count+=small.length/6;
    const old=[];
    for(let i=end;i<raw.length;i+=12)old.push([raw.readInt16LE(i)/2+tile.x,raw.readInt16LE(i+2)/2+tile.y,raw.readInt16LE(i+4)/8,raw.readInt16LE(i+6)/8,raw.readInt16LE(i+8)/1000]);
    const near=new Map();
    for(const o of old){const k=Math.floor(o[0]/100)+','+Math.floor(o[1]/100);if(!near.has(k))near.set(k,[]);near.get(k).push(o);}
    for(let j=0;j<small.length;j+=6){
      const x=tile.x+small[j]/2,n=tile.y+small[j+1]/2,w=small[j+2]/4,d=small[j+3]/4;
      assert.ok(x>=e.bounds[0]-1&&x<=e.bounds[2]+1&&n>=e.bounds[1]-1&&n<=e.bounds[3]+1,e.id);
      assert.ok(w*d>30&&w*d<170&&Math.min(w,d)>=3.4&&Math.max(w,d)<=22,[w,d].join());
      assert.ok(codeAt(small[j+4])>=0&&small[j+5]>=32&&small[j+5]<40);
      for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(const [p,q,a,b,t] of near.get((Math.floor(x/100)+u)+','+(Math.floor(n/100)+v))??[]){
        const c=Math.cos(t),s=Math.sin(t);
        // No closer than the short half of the small house.
        const r=Math.min(w,d)/2-.8;
        if(Math.hypot(Math.max(0,Math.abs((x-p)*c+(n-q)*s)-a),Math.max(0,Math.abs((n-q)*c-(x-p)*s)-b))<r)shown++;
      }
    }
  }
  assert.ok(count>50000,count);
  assert.equal(shown,0);
});
