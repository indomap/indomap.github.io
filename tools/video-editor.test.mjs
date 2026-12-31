import test from 'node:test';
import assert from 'node:assert/strict';
import {timeline,validStops} from '../src/tour-path.js';
import {project,loadProject} from '../src/video-project.js';
import {motions,transitions,template,presets,pose} from '../src/video-scenes.js';
import {mp4} from '../src/mp4.js';

const stop={name:'Monas',x:-884,y:62,z:-640,height:340,bearing:350,elevation:25};
const next={...stop,x:100,duration:3};

test('legacy tours keep their camera and export settings',()=>{
  const legacy={stops:[stop],shape:'9:16',tempo:'cepat',way:'live',fps:'60'};
  const restored=project(legacy);
  for(const key in legacy)assert.deepEqual(restored[key],legacy[key]);
  assert.equal(restored.track,null);
  assert.equal(restored.uhd,false);
});
test('project imports reject malformed stops and ignore unsafe options',async()=>{
  const file=data=>new Blob([JSON.stringify(data)]);
  const data=await loadProject(file({stops:[{...stop,motion:'constructor',duration:900,weather:'unknown',logo:'https://example.com/',title:'x'.repeat(200)}]}));
  assert.deepEqual(data.stops,[{...stop,duration:120,title:'x'.repeat(100)}]);
  await assert.rejects(loadProject(file({stops:[{}]})));
  await assert.rejects(loadProject(file({stops:[stop],track:{id:'private'}})));
});
test('scene duration, cuts and reduced motion share one timeline',()=>{
  const a={...stop,motion:'orbit',duration:4};
  const b={...next,transition:'cut',travel:8};
  const line=timeline([a,b]);
  assert.equal(line.seconds,7);
  assert.equal(line.at(2).view.bearing,410);
  assert.equal(line.at(4).index,1);
  assert.equal(timeline([a,b],2).seconds,3.5);
  assert.equal(timeline([a,next],1,true).at(2).view,a);
});
test('each camera move has a finite endpoint and flights start at that endpoint',()=>{
  for(const motion of Object.keys(motions)){
    const a={...stop,motion,duration:2};
    const last=pose(a,1),first=timeline([a,next]).at(2).view;
    for(const key of ['x','y','z','height','bearing','elevation']){
      assert.ok(Number.isFinite(last[key]),motion);
      assert.ok(Math.abs(first[key]-last[key])<.001,motion+' '+key);
    }
  }
});
test('transition durations and fades are sampled at the requested time',()=>{
  for(const transition of Object.keys(transitions)){
    const line=timeline([{...stop,duration:2},{...next,transition,travel:2}]);
    assert.equal(line.seconds,transition==='cut'?5:7);
    assert.equal(line.at(3).shade,['black','white'].includes(transition)?1:0);
  }
});
test('each template survives project serialization without changing the original',()=>{
  for(const name of Object.keys(presets)){
    const result=template([stop,next],name);
    assert.deepEqual(validStops(JSON.parse(JSON.stringify(result))),result);
    assert.ok(result.every(s=>s.duration&&s.title));
  }
  assert.equal(stop.motion,undefined);
});
test('AAC chunk follows video and is trimmed to the encoded frame duration',()=>{
  const frames=[{data:Uint8Array.of(1,2,3),key:true,shown:0}];
  const audio=[4,5,6].map(v=>Uint8Array.of(v));
  const bytes=Buffer.concat(mp4({frames,width:640,height:360,fps:30,config:[1],audio}));
  assert.ok(bytes.includes('mp4a'));
  const start=bytes.indexOf('mdat')+4;
  assert.equal(bytes.readUInt32BE(bytes.indexOf('stco')+12),start);
  assert.equal(bytes.readUInt32BE(bytes.lastIndexOf('stco')+12),start+3);
  assert.deepEqual([...bytes.subarray(start)],[1,2,3,4,5]);
});
