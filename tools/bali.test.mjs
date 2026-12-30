import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { regions, regionView, mapOf } from '../src/regions.js';
import { tileUrl,restoreOutlines } from '../src/metro.js';
import { tanahLotCove } from '../regions/bali/regency-tabanan/coast.js';
import { siteCatalog } from '../src/models/sites.js';
import { readRegions } from './build-regions.mjs';

const bali=regions.find(r=>r.id==='bali');
test('Tanah Lot sits off the mainland and the cove is applied only once',()=>{
  const raw=gunzipSync(readFileSync('data/java.bin.gz'));
  const data=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
  restoreOutlines(data);
  const rings=data.regions.find(r=>r.id==='bali').land;
  const original=rings.flat().length;
  tanahLotCove(rings);
  assert.equal(rings.flat().length,original+12);
  tanahLotCove(rings);
  assert.equal(rings.flat().length,original+12);
  const {jumps}=siteCatalog({stops:{}});
  const [x,z]=jumps.get('tanahLot').view;
  for(const ring of rings){
    let inside=false;
    for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2){
      if((ring[i+1]>-z)!==(ring[j+1]>-z)&&
        x<ring[i]+(ring[j]-ring[i])*(-z-ring[i+1])/(ring[j+1]-ring[i+1]))inside=!inside;
    }
    assert.equal(inside,false);
  }
  assert.ok(jumps.get('baliPantaiPandawa').view[2]<300);
});
test('Bali covers all nine municipalities and its camera stays clear of East Java',()=>{
  assert.equal(Object.keys(bali.districts).length,9);
  assert.equal(regionView('baliRaya'),bali.view);
  for(const [,lon,lat,height] of Object.values(bali.places)){
    assert.equal(mapOf((lon-106.83514670871315)*110672.82753326274,(-6.181184035345233-lat)*110540,height),'bali');
  }
  assert.equal(mapOf(850000,280000,3000),'ujungtimur');
});

test('Bali detail tiles belong to the nine city folders, including the Nusa islands',()=>{
  const raw=gunzipSync(readFileSync('data/metro-bali.bin.gz'));
  const {tiles}=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
  const owners=new Set();
  for(const tile of tiles){
    const path=tileUrl({...tile,folder:bali.overview});
    assert.match(path,/^\.\/regions\/bali\/[a-z-]+\/map\/tiles\//);
    assert.ok(existsSync(path));
    owners.add(path.split('/')[3]);
    if(tile.bounds[1]<-282000&&tile.bounds[0]>949000)assert.equal(path.split('/')[3],'regency-klungkung');
  }
  assert.deepEqual(owners,new Set(readRegions().municipalities.filter(k=>k.province==='bali').map(k=>k.slug)));
  assert.ok(tiles.length>1000);
  assert.ok(tiles.reduce((n,t)=>n+t.count,0)>1000000);
});

test('the wide island view includes Bali and the Nusa islands in both orientations',()=>{
  const raw=gunzipSync(readFileSync('data/java.bin.gz'));
  const overview=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
  assert.ok(overview.regions.some(part=>part.id==='bali'));
  for(const portrait of [false,true]){
    const {x,z,height,width}=regionView('jawa',portrait);
    for(const [,lon,lat] of Object.values(bali.places)){
      assert.ok(Math.abs((lon-106.83514670871315)*110672.82753326274-x)<(portrait?height:width)/2);
      assert.ok(Math.abs((-6.181184035345233-lat)*110540-z)<(portrait?width:height)/2);
    }
  }
});
