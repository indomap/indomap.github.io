import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {restoreOutlines} from '../src/metro.js';
import {dryLand} from '../src/dki.js';
import {inPoly} from '../src/building-geometry.js';
import {refinedShore} from '../regions/coastal-outlines.js';
import outlines from '../regions/coastal-outlines.json' with {type:'json'};

const raw=gunzipSync(readFileSync('data/java.bin.gz'));
const data=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
restoreOutlines(data);

test('Padar and Losari refine the overview once and keep their landmarks on land',()=>{
  for(const [id,x,n] of [['flores',1407829,-275930],['southsulawesi',1391436,114716]]){
    const original=data.regions.find(r=>r.id===id).land;
    const rings=refinedShore(id,original);
    assert.equal(rings.length,original.length);
    assert.ok(rings.some((r,i)=>r.length>original[i].length&&inPoly(r,x,n)),id);
    assert.deepEqual(refinedShore(id,rings),rings);
  }
});

test('Bali shoreline includes all five cuts and leaves the Broken Beach inlet open',()=>{
  const original=data.regions.find(r=>r.id==='bali').land;
  const rings=refinedShore('bali',original);
  for(const key of ['ulu','mel','kel','dia','bro']){
    const line=outlines[key];
    assert.ok(rings.some(r=>r.some((v,i)=>i%2===0&&v===line[0]&&line.every((p,j)=>r[i+j]===p))),key);
  }
  assert.ok(!rings.some(r=>inPoly(r,953528,-282067)));
  assert.ok(rings.some(r=>inPoly(r,953600,-282067)));
  assert.deepEqual(refinedShore('bali',rings),rings);
});

test('Raja Ampat viewpoints sit on land and repeated loads keep one copy of each island',()=>{
  const original=data.regions.find(r=>r.id==='southwestpapua').land;
  const rings=refinedShore('southwestpapua',original);
  for(const [x,n] of [[2593667,620904],[2568147,700954]]){
    assert.equal(rings.filter(r=>inPoly(r,x,n)).length,1);
  }
  for(const island of [...outlines.piaynemo,...outlines.wayag])assert.ok(rings.includes(island));
  assert.deepEqual(refinedShore('southwestpapua',rings),rings);
});

test('Barelang and Youtefa keep both approaches on land and the centre over water',()=>{
  for(const [id,x,n,angle] of [['riauislands',-309170,791768,.942],['papua',3749408,396463,-1.304]]){
    const original=data.regions.find(r=>r.id===id).land;
    const rings=refinedShore(id,original);
    for(const t of [-310,0,310]){
      const land=rings.some(r=>inPoly(r,x+t*Math.cos(angle),n-t*Math.sin(angle)));
      assert.equal(land,t!==0,id+' at '+t);
    }
    assert.deepEqual(refinedShore(id,rings),rings);
  }
});

test('Derawan, Belitung and Ratenggaro replace coarse edges without adding duplicate islands',()=>{
  for(const id of ['eastkalimantan','bangkabelitung','sumba']){
    const original=data.regions.find(r=>r.id===id).land;
    const rings=refinedShore(id,original);
    assert.equal(rings.length,original.length);
    assert.ok(rings.some((r,i)=>r.length>original[i].length),id);
    assert.deepEqual(refinedShore(id,rings),rings);
  }
});
test('Sota has land on both sides of the border and Duurstede has a dry courtyard',()=>{
  for(const [id,x,n,offsets] of [
    ['southpapua',3783237,-248421,[-100,0,150,800]],
    ['maluku',2415286,288050,[-28,0,28]]
  ]){
    const original=data.regions.find(r=>r.id===id).land;
    const rings=refinedShore(id,original);
    for(const dx of offsets)assert.ok(rings.some(r=>inPoly(r,x+dx,n)),id+' at '+dx);
    if(id==='maluku')assert.ok(!rings.some(r=>inPoly(r,x,n-100)));
    assert.deepEqual(refinedShore(id,rings),rings);
  }
});

test('trees and yards respect the six mapped channels across tile boundaries',()=>{
  for(const [name,x,n,dx,dn] of [
    ['Batanghari',-356464,508053,150,-175],
    ['Musi',-229251,352530,0,0],
    ['Kapuas',278068,680309,-200,0],
    ['Mahakam',1138230,627726,400,-400],
    ['Martapura',858597,316603,-50,0],
    ['Agats',3464401,72822,-200,0]
  ]){
    const base=[x-1000,n-1000,x+1000,n-1000,x+1000,n+1000,x-1000,n+1000];
    const dry=dryLand([base],[x-500,n-500,x+500,n+500],inPoly);
    assert.equal(dry(x+dx,n+dn),false,name);
    const bank=name==='Musi'?[x,n+300]:name==='Agats'?[x+200,n]:[x,n];
    assert.equal(dry(...bank),true,name+' bank');
  }
});
