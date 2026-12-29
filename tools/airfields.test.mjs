import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import layouts from '../src/models/airfields.json' with { type: 'json' };
import { addAirfields } from '../src/models/national-airfields.js';
import { destination } from '../src/models/destinations.js';

const sites=new Map(),jumps=new Map();
addAirfields((id,name,x,z,angle,w,d,h,draw)=>{
  assert.ok(!sites.has(id),id);
  const site={id,name,x,z,angle,w,d,h,draw};
  sites.set(id,site);
  return site;
},jumps);

test('national runway catalogue preserves dedicated airports and separated strips',()=>{
  const codes=new Map(layouts.map(f=>[f.code,f]));
  for(const code of 'CGK SUB HLP YIA SOC BWX KJT DHX DPS KWB BXW CJN WARP'.split(' ')){
    assert.ok(!codes.has(code),code);
  }
  for(const code of ['MLG','JOG','BDO','JBB']){
    const f=codes.get(code);
    assert.ok(f.areas.length&&f.areas.every(([k])=>k==='terminal'),code);
    assert.equal(f.strips.length,0);
  }
  assert.equal(codes.get('UPG').strips.length,2);
  assert.equal(codes.get('TNJ').strips.length,1);
  assert.equal(codes.get('AMQ').strips.length,1);
  assert.equal(codes.get('KNO').strips[0][1],60);
  assert.equal(sites.size,layouts.length);
  assert.equal(jumps.size,layouts.length);
  const rows=readFileSync(new URL('../docs/bandara.csv',import.meta.url),'utf8').trim().split(/\r?\n/).slice(1);
  assert.equal(rows.length,623);
  const ids=new Set(layouts.map(f=>f.id));
  for(const row of rows){
    const [terminal,runway,scheduled]=row.split(',').reverse();
    if(scheduled==='yes')assert.notEqual(runway,'belum',row);
    if(!['model lama','belum'].includes(runway)||terminal==='denah OSM'){
      assert.ok(ids.has(row.split(',')[0]),row);
    }
  }
});

test('all airfield meshes have finite vertices, valid views and clear runway centres',()=>{
  for(const f of layouts){
    const id='airport'+f.id.replaceAll('-',''),site=sites.get(id);
    assert.ok(jumps.get(id).view.every(Number.isFinite),id);
    for(const [[x,z,u,v],width] of f.strips){
      assert.ok(width>=2&&width<=100,id);
      assert.ok(Math.hypot(u-x,v-z)>119,id);
      assert.ok(site.contains(f.x+(x+u)/2,f.z+(z+v)/2),id);
    }
    assert.ok(!site.contains(f.x+site.w+1,f.z),id);
    for(const detail of [false,true]){
      const model=destination(site,detail);
      model.traverse(o=>{
        if(!o.geometry)return;
        const p=o.geometry.attributes.position;
        assert.ok(p.count>0&&p.array.every(Number.isFinite),id);
        o.geometry.dispose();
      });
    }
  }
});
