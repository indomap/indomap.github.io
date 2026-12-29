import test from 'node:test';
import assert from 'node:assert/strict';
import { readRegions, combine, landmarkFiles } from './build-regions.mjs';

const all=readRegions();

test('every city or regency of Sumatra, Kalimantan, Sulawesi, Java, Bali and Nusa Tenggara has one folder in its province',()=>{
  assert.equal(all.provinces.length,30);
  assert.equal(all.municipalities.length,451);
  assert.equal(new Set(all.municipalities.map(k=>k.adm2)).size,451);
  for(const k of all.municipalities){
    assert.equal(k.slug.startsWith('regency-'),k.name.startsWith('Kab. '),k.slug);
    assert.ok(k.coverage.length>0,k.slug);
  }
});

test('each label and choice of the menu belongs to one municipalities, and the list keeps its order',()=>{
  const {regions,groups}=combine(all);
  assert.deepEqual(regions.map(r=>r.id),all.areaList.slice().sort((a,b)=>a.order-b.order).map(a=>a.id));
  const options=groups.flatMap(g=>g.options.map(([id])=>id));
  assert.equal(new Set(options).size,options.length);
  for(const r of regions)if(r.places)for(const id of Object.keys(r.places))assert.ok(options.includes(id)||id==='rangkas',id);
  for(const r of regions)if(r.districts)assert.ok(Object.keys(r.districts).length,r.id);
});

test('the same name twice stops the build',()=>{
  const twice={...all,municipalities:[...all.municipalities,{...all.municipalities[0]}]};
  assert.throws(()=>combine(twice),/duplicate folder name/);
  const place={...all,municipalities:all.municipalities.map((k,i)=>i===1?{...k,places:{...k.places,...all.municipalities.find(o=>o.places).places}}:k)};
  assert.throws(()=>combine(place),/place .* also exists/);
  const missing={...all,municipalities:[...all.municipalities.slice(1),{...all.municipalities[0],coverage:['absent']}]};
  assert.throws(()=>combine(missing),/area absent does not exist/);
});

test('the landmarks of every area are found',()=>{
  assert.equal(landmarkFiles().length,31);
});
