import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { regions, regionView, mapOf } from '../src/regions.js';
import { tileUrl } from '../src/metro.js';
import { decodeView, encodeView } from '../src/share.js';
import { inArea, registered, resolveLandmarks } from '../src/landmark-list.js';
import { siteCatalog } from '../src/models/sites.js';

const groups={lombok:5,sumbawa:5,flores:8,alor:2,sumba:4,timor:8};
const areas=Object.keys(groups).map(id=>regions.find(r=>r.id===id));

test('Nusa Tenggara model shortcuts replace old labels and open on the right map',()=>{
  const catalog=siteCatalog({stops:{},routes:[]});
  const places=inArea(resolveLandmarks(registered(),catalog),'nusa');
  assert.deepEqual(new Set(places.map(p=>p.city)),new Set(Object.keys(groups)));
  for(const {id,city,view:[x,z,height]} of places){
    assert.equal(mapOf(x,z,height),city,id);
    assert.equal(catalog.sites.find(s=>s.id===id)?.area,city,id);
    assert.ok(!areas.some(a=>a.places?.[id]),id);
  }
  for(const id of ['ntPuraMeru','ntMasjidHubbulWathan','ntTamanNarmada','ntPuraBatuBolong',
    'ntSade','ntSirkuitMandalika','ntIstanaDalamLoka','ntBentengAsaKota','ntWaeRebo','ntPulauPadar','ntDanauKelimutu']){
    assert.equal(places.filter(p=>p.id===id).length,1,id);
  }
});

test('Nusa Tenggara destinations fit both overview orientations and shared links',()=>{
  for(const area of areas){
    assert.equal(Object.keys(area.districts).length,groups[area.id]);
    for(const [name,lon,lat,height] of Object.values(area.places)){
      const x=(lon-106.83514670871315)*110672.82753326274,z=(-6.181184035345233-lat)*110540;
      assert.equal(mapOf(x,z,height),area.id,name);
      const view=decodeView(encodeView({x,z,y:0,height,bearing:31,elevation:41,minutes:720}));
      assert.ok(view&&Math.hypot(view.x-x,view.z-z)<1,name);
      for(const portrait of [false,true]){
        const whole=regionView('jawa',portrait);
        assert.ok(Math.abs(whole.x-x)<(portrait?whole.height:whole.width)/2,name);
        assert.ok(Math.abs(whole.z-z)<(portrait?whole.width:whole.height)/2,name);
      }
    }
  }
});

test('all 32 municipalities have detailed map tiles and regional layers',()=>{
  const owners=new Set();
  for(const area of areas){
    const raw=gunzipSync(readFileSync('data/'+area.overview+'.bin.gz'));
    const index=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
    assert.deepEqual(Object.keys(index.areas).sort(),Object.values(area.districts).sort());
    assert.ok(Math.max(...index.grid.slice(0,2))<=4096);
    assert.ok(index.tiles.some(t=>t.count>0&&t.roads>0));
    for(const tile of index.tiles){
      const path=tileUrl({...tile,folder:area.overview});
      assert.match(path,/^\.\/regions\/(east|west)-nusa-tenggara\//);
      assert.ok(existsSync(path),path);
      owners.add(path.split('/')[3]);
    }
    for(const layer of ['city','village']){
      const file='data/'+layer+'-'+area.id+'.bin.gz';
      assert.ok(Object.keys(JSON.parse(gunzipSync(readFileSync(file))).tiles).length,file);
    }
  }
  assert.equal(owners.size,32);
});
