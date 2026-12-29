import { mapPath } from '../src/data-base.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { decodeTile } from '../src/details.js';
import { LEAST, thickness } from './build-coarse.mjs';

const read=name=>new Uint8Array(gunzipSync(readFileSync(new URL('../'+mapPath('assets/landmarks/'+name+'.bin.gz'),import.meta.url))));
const size=raw=>new DataView(raw.buffer).getUint32(4,true);

test('every detail tile has a coarse version with fewer triangles',()=>{
  let fine=0,rough=0;
  for(const [x,z,layers] of JSON.parse(readFileSync(new URL('../regions/special-capital-region-of-jakarta/landmarks.json',import.meta.url))))if(layers.includes('d')){
    const d=size(read(`d${x}_${z}`)),c=size(read(`c${x}_${z}`));
    assert(c>0&&c<=d,`${x}_${z}`);
    fine+=d;rough+=c;
  }
  assert(rough<fine*.35);
});

test('the coarse version keeps the large faces and their colours',async()=>{
  await MeshoptDecoder.ready;
  // Position, colour and role of the three corners, whatever corner comes first.
  const faces=name=>{
    const g=decodeTile(read(name).buffer,false),p=g.attributes.position.array,c=g.attributes.color.array,r=g.attributes.aRole.array,i=g.index.array,out=[];
    for(let f=0;f<i.length;f+=3)if(thickness(p,i[f]*3,i[f+1]*3,i[f+2]*3)>=LEAST)
      out.push([0,1,2].map(k=>{const v=i[f+k];return [...p.subarray(v*3,v*3+3),...c.subarray(v*3,v*3+3),r[v]].join();}).sort().join(';'));
    return {out:out.sort(),count:i.length/3};
  };
  const fine=faces('d1_0'),rough=faces('c1_0');
  assert.equal(rough.out.length,rough.count);
  assert.deepEqual(rough.out,fine.out);
});
