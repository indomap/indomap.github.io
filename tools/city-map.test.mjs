import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { mapPath } from '../src/data-base.js';
import { tileUrl } from '../src/metro.js';
import { regions } from '../src/regions.js';
import { prefixes, regionOf, siteFiles } from './regions.mjs';
import { content, readRegions } from './build-regions.mjs';

test('the source of a story and its translations belongs to one city',()=>{
  const {municipalities}=readRegions(),owner=municipalities.find(k=>k.slug==='regency-sumenep');
  const {stories,locales}=content([owner]);
  assert.ok(stories.masalembu.pelabuhanMasalembu);
  assert.ok(stories.madura.keratonSumenep);
  assert.deepEqual(Object.keys(locales.id),Object.keys(locales.en));
  assert.throws(()=>content([owner,owner]),/duplicate|also exists/);
});

test('city overviews, detail tiles and supporting layers share one cache',()=>{
  const maps=regions.filter(r=>r.mapFolder),table=prefixes(),files=new Set(siteFiles().map(([name])=>name));
  assert.ok(maps.some(r=>r.id==='masalembu'));
  for(const {id,mapFolder,overview} of maps){
    for(const layer of ['metro','city','village','infra']){
      const path=mapPath('data/'+layer+'-'+id+'.bin.gz');
      assert.equal(path,mapFolder+(layer==='metro'?'overview':layer)+'.bin.gz');
      assert.equal(regionOf(path,table),'city-'+mapFolder.split('/')[2]);
      if(layer!=='infra')assert.ok(files.has(path),path);
    }
    const raw=gunzipSync(readFileSync(mapFolder+'overview.bin.gz'));
    const {tiles}=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
    const names=tiles.map(t=>tileUrl({...t,folder:overview}).split('/').pop());
    assert.deepEqual(names.sort(),readdirSync(mapFolder+'tiles').filter(n=>/^\d/.test(n)).sort());
    for(const name of names){
      assert.match(name,/^\d+-\d+\.bin\.gz$/);
      assert.ok(files.has(mapFolder+'tiles/'+name));
    }
    if(existsSync(mapFolder+'small-houses'))for(const name of readdirSync(mapFolder+'small-houses')){
      if(/^[a-z]/.test(name))continue;
      assert.equal(mapPath('assets/small-houses/'+id+'-'+name),mapFolder+'small-houses/'+name);
      assert.ok(files.has(mapFolder+'small-houses/'+name));
    }
  }
  assert.ok(![...files].some(f=>f.startsWith('regions/')&&!f.endsWith('.bin.gz')&&!f.endsWith('/landmarks.json')));
  assert.equal(mapPath('data/metro-madura.bin.gz'),'data/metro-madura.bin.gz');
});

test('all view indexes and all municipal tile directories agree one to one',()=>{
  const remaining=new Set(siteFiles().map(([path])=>path).filter(path=>path.includes('/map/tiles/')));
  const views=new Set(regions.map(r=>r.overview).filter(Boolean));
  for(const view of views){
    const raw=gunzipSync(readFileSync(mapPath('data/'+view+'.bin.gz')));
    const {tiles}=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
    for(const entry of tiles){
      const path=tileUrl({...entry,folder:view}).replace(/^\.\//,'');
      assert.ok(remaining.delete(path),'missing or repeated tile '+path);
    }
  }
  assert.deepEqual([...remaining],[]);
});

test('region sources have no reserved directory levels',()=>{
  const dirs=readdirSync('regions',{recursive:true,withFileTypes:true}).filter(entry=>entry.isDirectory());
  assert.deepEqual(dirs.filter(dir=>dir.name.startsWith('_')).map(dir=>dir.name),[]);
});
