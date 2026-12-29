import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');

test('the camera tools stand on the left and the mini map on the right at every size',()=>{
  const html=read('index.html');
  const sides=id=>[...html.matchAll(new RegExp('#'+id+'\\{([^}]*)\\}','g'))].flatMap(m=>[...m[1].matchAll(/(?:^|;)(left|right):/g)].map(x=>x[1]));
  assert.deepEqual([...new Set(sides('cameraTools'))],['left']);
  assert.deepEqual([...new Set(sides('mapbox'))],['right']);
  // The panel of the first button opens beside it.
  assert.deepEqual([...new Set(sides('explorePanel'))],['left']);
  // Names keep clear of both: the tools are taller, the mini map is wider.
  const places=read('src/places.js');
  assert.match(places,/y > h-295\*hudScale && x-half<78\*hudScale/);
  assert.match(places,/x\+half>w-190\*hudScale/);
});
