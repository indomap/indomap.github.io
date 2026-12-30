import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { provinces } from '../src/about.js';
import { mapOf, regions, regionView } from '../src/regions.js';
import { fileAt } from '../src/arcade/city.js';
import { tileUrl } from '../src/metro.js';
import { encodeView, decodeView } from '../src/share.js';
import { areas as collections, extras, hunt, inArea, registered, resolveLandmarks, ordered } from '../src/landmark-list.js';
import { siteCatalog } from '../src/models/sites.js';

const counts={aceh:23,northsumatra:33,westsumatra:19,riau:12,riauislands:7,jambi:11,
  southsumatra:17,bengkulu:10,lampung:15,bangkabelitung:7,
  westkalimantan:14,centralkalimantan:14,southkalimantan:13,eastkalimantan:10,northkalimantan:5,
  northsulawesi:15,gorontalo:6,centralsulawesi:13,westsulawesi:6,southsulawesi:24,southeastsulawesi:17,
  maluku:11,northmaluku:10,papua:9,westpapua:7,southwestpapua:6,centralpapua:8,highlandpapua:8,southpapua:4};
const areas=regions.filter(r=>counts[r.id]);

for(const island of ['sumatra','kalimantan','sulawesi','malukupapua'])test(island+' has a playable collection with model views and clues in every province',()=>{
  const catalog=siteCatalog({stops:{},routes:[]});
  const collection=inArea(ordered(resolveLandmarks(registered(),catalog)),island);
  const targets=inArea(resolveLandmarks(hunt,catalog),island);
  assert.ok(new Set(collection.map(p=>p.id)).size>=20);
  for(const {id} of areas.filter(r=>collections[island].cities.includes(r.id))){
    assert.ok(targets.some(p=>p.city===id&&p.clue),id);
  }
  for(const {id,city,name,view:[x,z,height]} of collection){
    assert.equal(mapOf(x,z,height),city,id);
    const site=catalog.sites.find(s=>s.id===id);
    // Named views of natural features and towns have no dedicated 3D model.
    const view=extras.find(row=>row[0]===id)?.[4];
    if(view){
      const places=areas.find(r=>r.id===city).places;
      const [,lon,lat]=Object.values(places).find(([label])=>label===name);
      assert.ok(Math.hypot(x-(lon-106.83514670871315)*110672.82753326274,
        z+(lat+6.181184035345233)*110540)<height/2,id);
    }
    else if(site?.fixed&&id.startsWith('airport')){
      // National airfields belong to the shared catalogue.
      assert.equal(mapOf(site.x,site.z,height),city,id);
      assert.equal(catalog.jumps.get(id).group,'Bandara Indonesia');
    }else assert.equal(site?.area,city,id);
  }
});

test('Sumatra, Kalimantan, Sulawesi, Maluku and Papua menus, shared views and About agree on both sides of the equator',()=>{
  assert.equal(areas.length,29);
  for(const area of areas){
    assert.equal(Object.keys(area.districts).length,counts[area.id]);
    const [x,z,h]=provinces.find(([name])=>name===area.name)[1];
    assert.equal(mapOf(x,z,h),area.id);
    for(const [name,lon,lat,height] of Object.values(area.places)){
      const x=(lon-106.83514670871315)*110672.82753326274,z=(-6.181184035345233-lat)*110540;
      assert.equal(mapOf(x,z,height),area.id,name);
      assert.equal(fileAt({x,n:-z}),area.overview,name);
      const view=decodeView(encodeView({x,z,y:0,height,bearing:31,elevation:41,minutes:720}));
      assert.ok(view&&Math.hypot(view.x-x,view.z-z)<1,name);
      const whole=regionView('jawa');
      assert.ok(Math.abs(whole.x-x)<whole.width/2&&Math.abs(whole.z-z)<whole.height/2,name);
    }
  }
});

test('all Sumatra, Kalimantan, Sulawesi, Maluku and Papua municipalities own scenery and their provinces have settlement layers',()=>{
  const owners=new Set();
  for(const area of areas){
    const raw=gunzipSync(readFileSync('data/'+area.overview+'.bin.gz'));
    const index=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
    assert.ok(Math.max(...index.grid.slice(0,2))<=4096);
    assert.ok(index.tiles.some(t=>t.count>0&&t.roads>0));
    for(const t of index.tiles){
      const path=tileUrl(t);
      assert.ok(path.startsWith('./regions/'),path);
      owners.add(path.split('/').slice(2,4).join('/'));
    }
    for(const layer of ['city','village']){
      const file='data/'+layer+'-'+area.id+'.bin.gz';
      assert.ok(Object.keys(JSON.parse(gunzipSync(readFileSync(file))).tiles).length,file);
    }
  }
  assert.equal(owners.size,354);
});

function waterChannel(region){
  const raw=gunzipSync(readFileSync('data/metro-'+region+'.bin.gz'));
  const end=4+raw.readUInt32LE(),{grid:[w,,west,south,step]}=JSON.parse(raw.toString('utf8',4,end));
  return function channel(lon,lat){
    const i=Math.floor(((lon-106.83514670871315)*110672.82753326274-west)/step);
    const j=Math.floor(((lat+6.181184035345233)*110540-south)/step);
    return raw[end+2*(j*w+i)+1];
  }
}

test('Kalimantan, Sulawesi and Papua lake destinations centre on water',()=>{
  for(const area of areas.filter(a=>/kalimantan$|sulawesi$|^gorontalo$|papua$/.test(a.id))){
    const channel=waterChannel(area.id);
    for(const [name,lon,lat] of Object.values(area.places)){
      if(/^(Danau|Waduk) /.test(name))assert.equal(channel(lon,lat),0,name);
    }
  }
});

test('Lake Toba has open water around dry land on Samosir',()=>{
  const channel=waterChannel('northsumatra');
  assert.equal(channel(98.70,2.80),0);
  assert.equal(channel(98.62,2.83),0);
  assert.ok(channel(98.795,2.58)>=128);
});

for(const [island,count,minimum] of [['sumatra',10,45],['kalimantan',5,57],['sulawesi',6,68],['nusa',6,51],['bali',1,73],['malukupapua',8,117]])test(island+' landmark bundles render both levels of detail with finite geometry',async()=>{
  const {shared}=await import('../src/models/regions-shared.js');
  const {builder}=await import('../src/models/venues.js');
  const {kit}=await import('../src/models/destinations.js');
  const ids=new Set();
  assert.equal(collections[island].cities.length,count);
  for(const province of collections[island].cities){
    const {default:start}=await import('../assets/model/'+province+'.js');
    for(const row of start(key=>shared[key]).rows){
      assert.ok(!ids.has(row.id),row.id);
      ids.add(row.id);
      for(const detail of [false,true]){
        const m=builder(0,0);
        row.draw(kit(m,detail));
        const geo=m.finish().children[0].geometry;
        const vertices=geo.getAttribute('position');
        assert.ok(vertices.count>0&&vertices.array.every(Number.isFinite),row.id);
        assert.ok(geo.index.array.every(i=>i<vertices.count),row.id);
        geo.dispose();
      }
    }
  }
  assert.ok(ids.size>=minimum);
});
