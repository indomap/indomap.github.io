import test from 'node:test';
import assert from 'node:assert/strict';
import {packMap} from './pack-map.mjs';
import {mapIndex} from '../src/map-index.js';
import catalog from '../src/map-files.json' with {type:'json'};
import {indexRecords,recordsIn,splitBands,bandLoader} from '../src/detail-bands.js';
import {treeDetail} from '../src/trees.js';
import {wantsTile} from '../src/performance.js';
import {medianSteps,medianSpots} from '../src/pavements.js';

test('packed map keeps every owner and leaves gaps unassigned',()=>{
  const packed=packMap(catalog),find=mapIndex(packed);
  for(const [dir,list] of Object.entries(catalog)){
    const kind=dir.split('/map/')[1].split('/')[0];
    for(const id of list.split(' '))assert.equal(find(kind,id),dir,id);
  }
  assert(JSON.stringify(packed).length<JSON.stringify(catalog).length/2);
  const a='regions/a/b/map/tiles/',b='regions/a/c/map/tiles/';
  const probe=mapIndex(packMap({[a]:'jk12345-8000 jk12345-8002',[b]:'jk12345-8003'}));
  assert.equal(probe('tiles','jk12345-8001'),undefined);
  assert.equal(probe('tiles','jk12345-8003'),b);
  assert.throws(()=>packMap({[a]:'jk12345-8000',[b]:'jk12345-8000'}),/Duplicate/);
});

test('crossing a detail band preserves order and only requests each needed band once',async()=>{
  const data={pier:[[1,-1,5],[2,0,4],[3,524288,7]],stop:[[4,0,2]]};
  const asked=[],loaders={};
  for(const [k,rows] of splitBands(data))loaders[k]=bandLoader(async()=>{
    asked.push(k);return {default:rows};
  });
  const read=indexRecords(data);
  for(const box of [[-5,0,0,8],[-5,0,1,8],[0,0,2,8]])
    assert.deepEqual(await recordsIn(box,loaders),read(box));
  assert.deepEqual(asked,[-1,0]);
});

test('frame pressure preserves near trees, coarse twins and close-up landmarks',()=>{
  assert.equal(treeDetail(50,.73),0);
  assert(treeDetail(245,.73)>treeDetail(245));
  assert(wantsTile('d',450,320,false,1));
  assert(!wantsTile('d',450,320,false,.86));
  assert(wantsTile('d',450,320,true,.86));
  assert(!wantsTile('d',450,320,true,.73));
  assert(wantsTile('c',450,320,false,.73));
  assert(wantsTile('d',200,210,false,.73));
});

test('yielding a median scan keeps neighbours across batch boundaries',()=>{
  const roads=Array.from({length:130},(_,i)=>({pts:[0,i*12,50,i*12],w:8}));
  const scan=medianSteps(roads);
  assert.equal(scan.next().done,false);
  let r;
  do r=scan.next();while(!r.done);
  assert(r.value.length>0);
  assert.deepEqual(r.value,medianSpots(roads));
});
