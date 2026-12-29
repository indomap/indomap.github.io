import test from 'node:test';
import assert from 'node:assert/strict';
import { readWilayah, combine, landmarkFiles } from './build-regions.mjs';

const all=readWilayah();

test('every kab/kota of Java has one folder in its province',()=>{
  assert.equal(all.provinces.length,6);
  assert.equal(all.kota.length,119);
  assert.equal(new Set(all.kota.map(k=>k.adm2)).size,119);
  for(const k of all.kota){
    assert.equal(k.slug.startsWith('kab-'),k.nama.startsWith('Kab. '),k.slug);
    assert.ok(k.warisan.length>0,k.slug);
  }
});

test('each label and choice of the menu belongs to one kota, and the list keeps its order',()=>{
  const {regions,groups}=combine(all);
  assert.deepEqual(regions.map(r=>r.id),all.kawasan.slice().sort((a,b)=>a.urutan-b.urutan).map(a=>a.id));
  const options=groups.flatMap(g=>g.options.map(([id])=>id));
  assert.equal(new Set(options).size,options.length);
  for(const r of regions)if(r.places)for(const id of Object.keys(r.places))assert.ok(options.includes(id)||id==='rangkas',id);
  for(const r of regions)if(r.districts)assert.ok(Object.keys(r.districts).length,r.id);
});

test('the same name twice stops the build',()=>{
  const twice={...all,kota:[...all.kota,{...all.kota[0]}]};
  assert.throws(()=>combine(twice),/nama folder sama/);
  const place={...all,kota:all.kota.map((k,i)=>i===1?{...k,tempat:{...k.tempat,...all.kota.find(o=>o.tempat).tempat}}:k)};
  assert.throws(()=>combine(place),/tempat .* juga ada/);
  const missing={...all,kota:[...all.kota.slice(1),{...all.kota[0],warisan:['tidakAda']}]};
  assert.throws(()=>combine(missing),/kawasan tidakAda tidak ada/);
});

test('the landmarks of every area are found',()=>{
  assert.equal(landmarkFiles().length,19);
});
