import test from 'node:test';
import assert from 'node:assert/strict';
import {adaptiveQuality} from '../src/performance.js';
import {tagsFor,attributes} from '../src/building-tags.js';
import tags from '../src/building-tags.json' with {type:'json'};
import {TrafficSpace} from '../src/traffic-space.js';
import {openApproach,clearHeading} from '../src/explore.js';
import {wakeStrength} from '../src/ferry.js';
import {pose} from '../src/airport-traffic.js';

test('adaptive map resolution is bounded and recovers after sustained spare time',()=>{
  const sample=adaptiveQuality(.73);
  for(let i=0;i<180;i++)sample(70,true);
  assert.equal(sample(70,true),.73);
  for(let i=0;i<1200;i++)sample(17,true);
  assert.equal(sample(17,true),1);
  assert.equal(sample(800,false),1);
});

test('OSM attributes require a unique footprint and valid units',()=>{
  const ways=new Set();
  for(const [id,rows] of Object.entries(tags)){
    const blocks=rows.flatMap(row=>row[0]);
    assert.equal(tagsFor(id,blocks).size,rows.length);
    for(const row of rows){
      const tag=attributes(row);
      assert.ok(tag.offset<=2&&tag.overlap>=80&&tag.overlap<=100);
      assert.ok(tag.height>0&&!ways.has(tag.way));
      ways.add(tag.way);
    }
    assert.equal(tagsFor(id,[...blocks,...blocks]).size,0);
  }
  const fields=[[1,2,3,4,5,87],123,0,100,'Home','house'];
  assert.equal(attributes([...fields,'12 m','2','','red','']).height,12);
  assert.equal(attributes([...fields,'-9','2','','','']).height,6.8);
  assert.equal(attributes([...fields,'bad','500','','','']).height,8.7);
});

test('wet lanes leave more braking distance behind a stopped leader',()=>{
  const space=new TrafficSpace();
  const car={x:0,n:0,y:0,dir:1,ux:1,un:0,l:2,w:1,headway:1,speed:10};
  space.insert(car);space.insert({...car,x:12,speed:0});
  const dry=space.pace(car,14);
  car.rainGap=1.5;
  assert.ok(space.pace(car,14)<dry);
});

test('street entry clears walls and looks along an open approach',()=>{
  const solid=(x,z)=>Math.abs(x)<6&&Math.abs(z)<6;
  const eye=openApproach(0,0,solid);
  assert.ok(!solid(eye.x,eye.z));
  const yaw=clearHeading(eye,eye.yaw,solid);
  assert.ok(!solid(eye.x+Math.sin(yaw)*7,eye.z-Math.cos(yaw)*7));
  assert.equal(openApproach(0,0,()=>false),null);
});

test('ship wakes fade at both ports and pushback starts and ends at rest',()=>{
  assert.equal(wakeStrength(0),0);
  assert.equal(wakeStrength(1),0);
  assert.equal(wakeStrength(.5),1);
  const plane={start:0,duration:10,points:[[0,0,0,0,'Parkir'],[10,0,25,0,'Pushback']]};
  assert.equal(pose(plane,0).speed,0);
  assert.ok(pose(plane,5000).speed>0);
  assert.equal(pose(plane,10000).speed,0);
});
