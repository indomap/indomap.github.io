import test from 'node:test';
import assert from 'node:assert/strict';
import {dialAngle,wheelAngles} from '../src/rotation.js';

test('shift scroll separates rotation from tilt and bounds large steps',()=>{
  assert.deepEqual(wheelAngles({deltaX:32,deltaY:0,deltaMode:0}),[.128,0]);
  assert.deepEqual(wheelAngles({deltaX:0,deltaY:-2,deltaMode:1}),[0,-.128]);
  assert.deepEqual(wheelAngles({deltaX:-1,deltaY:1,deltaMode:2}),[-.45,.45]);
});

test('dial follows full turns and crosses the angle seam in either direction',()=>{
  const edges=[[0,-20],[30,0],[0,20],[-30,0],[0,-20]];
  let sum=0;
  for(let i=1;i<edges.length;i++)sum+=dialAngle(...edges[i-1],...edges[i]);
  assert.equal(sum,2*Math.PI);
  assert.ok(Math.abs(dialAngle(-20,1,-20,-1)-.1)<.001);
  assert.ok(Math.abs(dialAngle(-20,-1,-20,1)+.1)<.001);
});
