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
  assert.equal(rows.length,622);
  assert.ok(!rows.some(row=>row.startsWith('WAPI,')));
  const ids=new Set(layouts.map(f=>f.id));
  for(const row of rows){
    const [terminal,runway,scheduled]=row.split(',').reverse();
    if(scheduled==='yes')assert.notEqual(runway,'belum',row);
    if(!['model lama','belum'].includes(runway)||terminal==='denah OSM'){
      assert.ok(ids.has(row.split(',')[0]),row);
    }
  }
});

test('Saumlaki searches lead to Mathilda Batlayeri at the SXK site, not former Olilit',()=>{
  assert.ok(!sites.has('airportWAPI')&&!jumps.has('airportWAPI'));
  const site=sites.get('airportWPAS'),jump=jumps.get('airportWPAS');
  assert.equal(site.name,'Bandara Mathilda Batlayeri · SXK/WAPS');
  assert.equal(jump.name,site.name);
  for(const term of ['SXK','WAPS','WPAS','Bandara Saumlaki','Mathilda Batlayeri'])
    assert.ok(jump.alias.includes(term),term);
  assert.deepEqual(jump.view.slice(0,2),[2711357,184419]);
  assert.deepEqual([site.x,site.z],[2711697,184289]);
  const fields=layouts.filter(field=>field.code==='SXK');
  assert.equal(fields.length,1);
  const [[x,z,u,v],width]=fields[0].strips[0];
  assert.equal(width,45);
  assert.ok(Math.abs(Math.hypot(u-x,v-z)-2300)<10);
});

test('SXK keeps its tall central ridge, low wings and an apron-facing camera',()=>{
  const site=sites.get('airportWPAS');
  const [,,span,bearing]=jumps.get(site.id).view;
  assert.ok(span<100&&bearing>135&&bearing<170);
  for(const detail of [false,true]){
    const model=destination(site,detail);
    let ridge=0,wing=0;
    model.traverse(o=>{
      if(!o.isMesh)return;
      const p=o.geometry.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i)+329,z=p.getZ(i)-125.5;
        const u=.903*x+.429*z,v=.903*z-.429*x;
        if(Math.abs(v)>24)continue;
        if(Math.abs(u)<1)ridge=Math.max(ridge,p.getY(i));
        if(Math.abs(u)>21&&Math.abs(u)<29)wing=Math.max(wing,p.getY(i));
      }
    });
    assert.ok(ridge>17&&wing>5&&wing<8,JSON.stringify({ridge,wing}));
  }
  // Reserve the drop-off for pedestrians without deleting mapped buildings.
  assert.equal(site.contains(site.x-343,site.z+155,5),true);
  assert.equal(site.contains(site.x-343,site.z+155),false);
});

test('Komodo, Pattimura and Sentani open on the terminal and retain distinct roof profiles',()=>{
  for(const [id,min,max] of [['WATO',20,23],['WAPP',27,29],['WAJJ',25,26.5]]){
    const site=sites.get('airport'+id);
    const [x,z,span,yaw]=jumps.get(site.id).view;
    assert.ok(site.contains(x,z)&&span<210,id);
    const angle=(yaw-12)*Math.PI/180;
    for(const detail of [false,true]){
      const model=destination(site,detail);
      let top=0;
      model.traverse(o=>{
        if(!o.isMesh)return;
        const p=o.geometry.attributes.position;
        for(let i=0;i<p.count;i++){
          const dx=p.getX(i)+site.x-x,dz=p.getZ(i)+site.z-z;
          if(Math.abs(dx*Math.cos(angle)-dz*Math.sin(angle))<6&&Math.hypot(dx,dz)<70)
            top=Math.max(top,p.getY(i));
        }
        o.geometry.dispose();
      });
      assert.ok(top>=min&&top<=max,id+' roof '+top);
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

test('surveyed terminals and shelters leave the runway clear and taxiways reach it',()=>{
  const plans=JSON.parse(readFileSync(new URL('./airfield-plans.json',import.meta.url),'utf8'));
  const byId=new Map(layouts.map(f=>[f.id,f]));
  for(const [id,plan] of Object.entries(plans)){
    const field=byId.get(id);
    assert.ok(field,id);
    for(const [[x,z,u,v],width] of field.strips){
      const length=Math.hypot(u-x,v-z);
      const across=(a,b)=>((a-x)*(v-z)-(b-z)*(u-x))/length;
      for(const [kind,p] of field.areas){
        if(!['pavilion','tower','hut'].includes(kind))continue;
        const distances=[];
        for(let i=0;i<p.length;i+=2)distances.push(across(p[i],p[i+1]));
        assert.ok(Math.min(...distances)>width/2||Math.max(...distances)<-width/2,id);
      }
      for(const [p] of plan.paths??[]){
        assert.ok(Math.min(Math.abs(across(p[0],p[1])),Math.abs(across(p.at(-2),p.at(-1))))<1,id);
      }
    }
  }
  const npo=byId.get('WIOG');
  assert.ok(npo.areas.some(([kind])=>kind==='tower'));
  assert.ok(npo.areas.some(([kind])=>kind==='pavilion'));
  for(const [id,len,width] of [['WIOG',1300,30],['WILW',900,25],['WAJD',1640,30]]){
    const [[x,z,u,v],w]=byId.get(id).strips[0];
    assert.equal(w,width,id);
    assert.ok(Math.abs(Math.hypot(x-u,z-v)-len)<2,id);
  }
});
