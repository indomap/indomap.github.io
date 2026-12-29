import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { mapPath } from '../src/data-base.js';
import { tileUrl } from '../src/metro.js';
import { regions } from '../src/regions.js';
import { prefixes, regionOf, siteFiles } from './regions.mjs';
import { content, readWilayah } from './build-regions.mjs';

test('the source of a story and its translations belongs to one city',()=>{
  const {kota}=readWilayah(),owner=kota.find(k=>k.slug==='kab-sumenep');
  const {stories,locales}=content([owner]);
  assert.ok(stories.masalembu.pelabuhanMasalembu);
  assert.ok(stories.madura.keratonSumenep);
  assert.deepEqual(Object.keys(locales.id),Object.keys(locales.en));
  assert.throws(()=>content([owner,owner]),/ganda|juga ada/);
});

test('city overviews, detail tiles and supporting layers share one cache',()=>{
  const maps=regions.filter(r=>r.peta),table=prefixes(),files=new Set(siteFiles().map(([name])=>name));
  assert.ok(maps.some(r=>r.id==='masalembu'));
  for(const {id,peta,overview} of maps){
    for(const layer of ['metro','kota','desa','infra']){
      const path=mapPath('data/'+layer+'-'+id+'.bin.gz');
      assert.equal(path,peta+(layer==='metro'?'ikhtisar':layer)+'.bin.gz');
      assert.equal(regionOf(path,table),id);
      if(layer!=='infra')assert.ok(files.has(path),path);
    }
    const raw=gunzipSync(readFileSync(peta+'ikhtisar.bin.gz'));
    const {tiles}=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
    const names=tiles.map(t=>tileUrl({...t,folder:overview}).split('/').pop());
    assert.deepEqual(names.sort(),readdirSync(peta+'petak').sort());
    for(const name of names){
      assert.match(name,/^\d+-\d+\.bin\.gz$/);
      assert.ok(files.has(peta+'petak/'+name));
    }
    if(existsSync(peta+'kecil'))for(const name of readdirSync(peta+'kecil')){
      assert.equal(mapPath('assets/kecil/'+id+'-'+name),peta+'kecil/'+name);
      assert.ok(files.has(peta+'kecil/'+name));
    }
  }
  assert.ok(![...files].some(f=>f.startsWith('wilayah/')&&!f.endsWith('.bin.gz')));
  assert.equal(mapPath('data/metro-madura.bin.gz'),'data/metro-madura.bin.gz');
});
