import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');

test('computers and phones share one filmic curve and one exposure',()=>{
  assert.deepEqual([...main.matchAll(/renderer\.toneMapping\s*=\s*([^;]+);/g)].map(m=>m[1]),['THREE.ACESFilmicToneMapping']);
  assert.deepEqual([...main.matchAll(/^.*toneMappingExposure\s*=.*$/gm)].map(m=>m[0].trim()),['renderer.toneMappingExposure=1.18+night*1.55;']);
});
