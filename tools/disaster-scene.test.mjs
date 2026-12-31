import test from 'node:test';
import assert from 'node:assert/strict';
import {advance,approach,blocked,escape,nearbyRoofs,water} from '../src/disaster-model.js';

const scene=kind=>({kind,x:0,z:0,radius:100,power:1,speed:1,progress:0,time:0,dx:0,dz:1,runners:new WeakMap()});
test('weather changes simulated spread, pause and speed affect only the drill',()=>{
  for(const kind of ['flood','fire']){
    const wet=scene(kind),dry=scene(kind);
    advance(wet,.1,true,1);advance(dry,.1,false,1);
    assert.equal(wet.progress>dry.progress,kind==='flood');
    wet.paused=true;advance(wet,.1,true,1);
    assert.equal(wet.time,.1);
    dry.speed=4;advance(dry,.1,false,1);assert.equal(dry.time,.5);
  }
});
test('a level flood leaves high ground, bridges and distant roads open',()=>{
  const s=scene('flood');s.progress=.5;
  const hill=x=>x*.2;
  assert.ok(blocked(s,1,2,0,hill));
  assert.ok(!blocked(s,60,2,0,hill));
  assert.ok(!blocked(s,1,2,12,hill));
  assert.ok(!blocked(s,-101,0,0,hill));
});
test('wave front moves inland along the chosen axis',()=>{
  const s=scene('wave');s.progress=1/2.4;
  assert.ok(water(s,0,0)>water(s,0,50));
  s.progress=1.5/2.4;
  assert.ok(water(s,0,50)>water(s,0,0));
  s.dx=1;s.dz=0;
  assert.ok(water(s,50,0)>water(s,0,50));
});
test('residents on opposite sides run away and stop at the end of their path',()=>{
  for(const side of [-1,1]){
    const s=scene('quake'),p={},pose={x:side*4,z:2};
    const route={x:-10,z:2,dx:1,dz:0,length:20};
    escape(s,p,pose,route);
    s.time=1;assert.ok(escape(s,p,pose,route));assert.equal(pose.dx,side);
    s.time=10;assert.ok(!escape(s,p,pose,route));assert.equal(pose.x,side*10);
    assert.deepEqual(p,{});
  }
});
test('fire uses local and streamed roofs and approaches on a surface street',()=>{
  const s=scene('fire');
  const roofs=nearbyRoofs(s,[{h:11,rings:[[20,0,30,0,30,10]]}],[{x:0,y:0,blocks:[6,8,40,40,0,70]}]);
  assert.deepEqual(roofs.map(r=>[r.x,r.z,r.h]),[[3,-4,7],[25,-5,11]]);
  const road={first:0,last:1,p:[-60,8,60,8]};
  assert.equal(approach([{...road,heights:[5,5]}],roofs[0]),undefined);
  assert.equal(approach([road],roofs[0]).z,-8);
  s.fires=roofs;
  assert.ok(blocked(s,3,-4,0));
  assert.ok(!blocked(s,3,-4,9));
});

test('temporary meshes are finite, level water skips terrain displacement and reset disposes all resources',async()=>{
  const {effects}=await import('../src/disaster-effects.js');
  const {Group}=await import('three');
  const world=new Group();
  for(const kind of ['wave','flood','quake','eruption','fire']){
    const s={...scene(kind),progress:.5,time:6,wind:1,fires:[{x:5,z:2,h:7,width:4}]};
    const visual=effects(world,s,()=>1);
    visual.draw();
    const meshes=world.children[0].children;
    let disposed=0;
    if(kind==='wave'||kind==='flood')assert.equal(meshes[0].material.defines.RELIEF_OFF,1);
    for(const mesh of meshes){
      assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite));
      if(mesh.instanceMatrix)assert.ok(mesh.instanceMatrix.array.every(Number.isFinite));
      for(const resource of [mesh.geometry,mesh.material])resource.addEventListener('dispose',()=>disposed++);
    }
    visual.dispose();
    assert.equal(disposed,meshes.length*2);
    assert.equal(world.children.length,0);
  }
});
