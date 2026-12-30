import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {ordered, registered, resolveLandmarks} from '../src/landmark-list.js';
import {siteCatalog} from '../src/models/sites.js';

const root=new URL('../regions/maluku/regency-kepulauan-tanimbar/',import.meta.url);
const read=file=>readFileSync(new URL(file,root));
function unpack(file){
  const bytes=gunzipSync(read(file)),end=4+bytes.readUInt32LE();
  return [JSON.parse(bytes.toString('utf8',4,end)),bytes.length-end];
}

test('Tanimbar stories have independent destinations in both languages',()=>{
  const stories=JSON.parse(read('stories.json')).maluku;
  const places=ordered(resolveLandmarks(registered(),siteCatalog({stops:{}})));
  const targets=new Set();
  for(const id of ['kotaSaumlaki','saumlaki','danauLorulun','airportWPAS']){
    const place=places.find(p=>p.id===id);
    assert.equal(place?.city,'maluku',id);
    targets.add(place.view.slice(0,2).join());
    for(const lang of ['id','en']){
      const count=stories[id][lang].trim().split(/\s+/).length;
      assert.ok(count>=40&&count<=80,id+' '+lang);
    }
  }
  assert.equal(targets.size,4);
});

test('Tanimbar village, hospital and lake labels resolve to indexed detail tiles',()=>{
  const {menu,places}=JSON.parse(read('city.json'));
  const [layer]=unpack('layers/metro-maluku.bin.gz');
  const labels=new Map();
  for(const [,entry] of layer.tiles){
    const [tile,bytes]=unpack('map/tiles/'+entry.id+'.bin.gz');
    assert.equal(bytes,entry.count*12,entry.id);
    assert.equal(tile.roads.filter(([kind])=>kind<7).length,entry.roads,entry.id);
    for(const [name,x,z] of tile.places??[])labels.set(name,{tile,x,z});
  }
  for(const [id,name] of [['kotaSaumlaki','Saumlaki'],['danauLorulun','Danau Lorulun']]){
    const {x,z}=labels.get(name);
    assert.deepEqual(registered().find(row=>row[0]===id)[4].slice(0,2),[x,z]);
  }
  for(const key of ['pmIlngei','pmTumbur','pmWowonda','pmLorulun','pmDanauLorulun','pmRsudSaumlaki']){
    const [name,lon,lat]=places[key];
    assert.ok(menu.some(([id])=>id===key));
    const {tile,x,z}=labels.get(name);
    assert.ok(Math.abs(x-(lon-106.83514670871315)*110672.82753326274)<1,name);
    assert.ok(Math.abs(z+(lat+6.181184035345233)*110540)<1,name);
    if(key==='pmDanauLorulun')assert.ok(tile.water.some(ring=>ring.length>6));
    else assert.ok(tile.count>0,name);
  }
});
