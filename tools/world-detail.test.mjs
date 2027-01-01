import test from 'node:test';
import assert from 'node:assert/strict';
import {Box3,Vector3} from 'three';
import {selectTiles} from '../src/metro.js';
import {chaseDistance} from '../src/explore.js';
import {walkingBlocks} from '../src/footprints.js';
import {frontage,detailLayer} from '../src/local-details.js';
import {blockGeometry,roofProfile} from '../src/building-geometry.js';
import {pauseDuration} from '../src/pedestrians.js';
import history from '../src/osm-history.json' with {type:'json'};

test('under load retain the closest tiles and reduce full-detail radius',()=>{
  const entries=Array.from({length:60},(_,i)=>({id:i,box:new Box3(
    new Vector3(i*200,0,0),new Vector3(i*200+10,20,10))}));
  const target=new Vector3(),view={height:100,tall:{intersectsBox:()=>true}};
  const all=selectTiles(entries,target,view),light=selectTiles(entries,target,{...view,range:.73});
  assert.equal(light.length,35);
  assert.equal(light[0].entry.id,0);
  assert.equal(all[9].tier,1);
  assert.equal(light[9].tier,2);
});

test('drone clears a mapped roof and the chase arm retracts before a wall',()=>{
  const solid=walkingBlocks([0,0,16,16,0,40],0,0,new Map([[0,{height:9}]]));
  assert.equal(solid(0,0,8),true);
  assert.equal(solid(0,0,10),false);
  const vehicle={x:6,z:0,y:1},heading={x:1,z:0};
  const first=chaseDistance(vehicle,heading,8,8,.05,solid,()=>0);
  assert.ok(first<4);
  const back=chaseDistance(vehicle,heading,8,first,.05,()=>false,()=>0);
  assert.ok(back>first&&back<8);
});

test('tagged facades face streets and respect occupied lots and missing roads',()=>{
  const tag={kind:'retail',height:6,way:41};
  assert.equal(frontage(tag,0,12,8,0,15).angle,0);
  assert.equal(frontage({...tag,kind:'mosque'},0,12,8,0,15),undefined);
  const tile={x:0,y:0,blocks:[0,0,48,32,0,60],roads:[[1,[-20,15,20,15]]],water:[]};
  const render=(data,blocked)=>detailLayer(data,[],[0,6],{blocked,tags:new Map([[0,tag]]),look:'bali'}).children.length;
  assert.equal(render(tile),1);
  assert.equal(render(tile,()=>true),0);
  assert.equal(render({...tile,roads:[]}),0);
});

test('only recognised roof profiles override the shared hipped geometry',()=>{
  assert.deepEqual(['gabled','pyramidal','flat','onion',undefined].map(roofProfile),[1,2,3,0,0]);
  const geo=blockGeometry(5),shared=blockGeometry();
  assert.equal(geo.attributes.aProfile.count,5);
  assert.equal(shared.attributes.aProfile.count,shared.attributes.position.count);
  assert.ok(shared.attributes.aProfile.array.every(x=>x===0));
});

test('visitor stops vary by destination and time',()=>{
  assert.ok(pauseDuration('station',7)>pauseDuration('station',14));
  assert.ok(pauseDuration('market',8)>pauseDuration('market',17));
  assert.equal(pauseDuration('monas',23),0);
  assert.equal(pauseDuration('office',8),0);
});

test('OSM comparison only holds bounded diagram samples from the latest sync',()=>{
  assert.ok(history.slice(1).every(r=>!r.comparison));
  const scenes=history[0]?.comparison??[];
  assert.ok(scenes.length<=64);
  for(const [city,id,context,before,after] of scenes){
    assert.ok(city&&id&&context.length<=32&&before.length+after.length);
    for(const [kind,points] of [...context,...before,...after]){
      assert.ok(['blocks','roads','water','places'].includes(kind));
      assert.ok(points.length>=2&&points.length%2===0&&points.every(Number.isFinite));
    }
  }
});
