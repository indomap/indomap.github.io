import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {ordered, registered, resolveLandmarks} from '../src/landmark-list.js';
import {placeTag} from '../src/places.js';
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
    for(const [name,x,z] of tile.places??[]){
      if(name==='Saumlaki'||name==='Danau Lorulun')assert.ok(!labels.has(name),name);
      labels.set(name,{tile,x,z});
    }
  }
  for(const [id,name] of [['kotaSaumlaki','Saumlaki'],['danauLorulun','Danau Lorulun']]){
    const {x,z}=labels.get(name);
    assert.deepEqual(registered().find(row=>row[0]===id)[4].slice(0,2),[x,z]);
  }
  assert.deepEqual(places.pmSaumlaki.slice(1,3),[131.311115,-7.968899]);
  assert.deepEqual(places.pmDanauLorulun.slice(1,3),[131.339205,-7.845261]);
  for(const key of ['pmSaumlaki','pmIlngei','pmPermukimanIlngei','pmTumbur','pmWowonda','pmLorulun','pmDanauLorulun','pmRsudSaumlaki']){
    const [name,lon,lat]=places[key];
    assert.ok(menu.some(([id])=>id===key));
    const {tile,x,z}=labels.get(name);
    assert.ok(Math.abs(x-(lon-106.83514670871315)*110672.82753326274)<1,name);
    assert.ok(Math.abs(z+(lat+6.181184035345233)*110540)<1,name);
    if(key==='pmDanauLorulun')assert.ok(tile.water.some(ring=>ring.length>6));
    else assert.ok(tile.count>0,name);
  }
});

test('airport tags reserve space for the complete IATA/ICAO pair',()=>{
  const name=registered().find(row=>row[0]==='airportWPAS')[2];
  assert.deepEqual(placeTag(name),{suffix:' · SXK/WAPS',maxWidth:300});
  assert.deepEqual(placeTag('Ilngei'),{suffix:'',maxWidth:202});
});

test('Ilngei includes both roads and ten buildings from changesets 194008743 and 194014169',()=>{
  const file='map/tiles/maluku14167-8550.bin.gz';
  const [tile,length]=unpack(file);
  const blocks=gunzipSync(read(file)).subarray(-length);
  const centres=[];
  for(let i=0;i<length;i+=12){
    centres.push([tile.x+blocks.readInt16LE(i)/2,tile.y+blocks.readInt16LE(i+2)/2]);
  }
  const [,cx,cz]=tile.places.find(([name])=>name==='Permukiman Ilngei');
  for(const [x,y] of [
    [2706224,-185598],[2706260,-185592],[2706366,-185698],[2706238,-185665],[2706243,-185605],
    [2706649,-185728],[2706652,-185757],[2706679,-185752],[2706686,-185703],[2706659,-185695]
  ]){
    assert.ok(Math.hypot(cx-x,cz+y)<260);
    assert.equal(centres.filter(([u,v])=>Math.hypot(u-x,v-y)<2).length,1);
  }
  assert.ok(tile.roads.some(([kind,line])=>kind===5&&line[0]===2706625&&line[1]===-185744));
  assert.ok(tile.roads.some(([kind,line])=>kind===5&&line[0]===2706301&&line[1]===-185655));
});
