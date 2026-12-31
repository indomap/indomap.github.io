import test from 'node:test';
import assert from 'node:assert/strict';
import {scenarios,journey} from '../src/disaster.js';

test('each fictional drill has reachable and blocked destinations in both languages',()=>{
  assert.equal(scenarios.length,5);
  for(const s of scenarios){
    for(const copy of [s.name,s.prompt,s.note])assert.equal(copy.split('|').filter(Boolean).length,2);
    assert.equal(new URL(s.source).protocol,'https:');
    const trips=[0,1,2].map(i=>journey(s,i));
    assert.ok(trips.some(t=>t.blocked),s.name);
    assert.ok(trips.some(t=>!t.blocked),s.name);
    for(const {path,last,blocked} of trips){
      assert.deepEqual(path[0],[10,6]);
      assert.ok(last>0);
      for(let i=1;i<path.length;i++){
        const [x,y]=path[i], [a,b]=path[i-1];
        assert.equal(Math.abs(x-a)+Math.abs(y-b),1);
      }
      for(let i=0;i<last;i++)assert.equal(s.affected(...path[i],i),false);
      assert.equal(s.affected(...path[last],last),blocked);
      if(!blocked)assert.equal(last,path.length-1);
    }
  }
});

test('rising flood can cut off a route initially clear of water',()=>{
  const flood=scenarios[0];
  const west=journey(flood,0);
  assert.ok(west.path.every(([x,y])=>!flood.affected(x,y,0)));
  assert.ok(west.blocked);
  assert.equal(journey(flood,1).blocked,false);
});
