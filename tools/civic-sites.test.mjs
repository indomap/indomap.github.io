import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {decodeJakpus} from '../src/jakpus.js';
import {decodeTile} from '../src/metro.js';
import {mapPath} from '../src/data-base.js';
import {siteCatalog,coreSite} from '../src/models/sites.js';
import {registered,ordered,resolveLandmarks} from '../src/landmark-list.js';
import {destination} from '../src/models/destinations.js';
import {regional} from './all-models.mjs';

const ids=[
  'purnaBhakti','sombaOpu','barugaSomba','cibodasGarden','cibinongGarden','daraJuanti','kastela',
  'tamanPrasasti','bidakara','djuanda','cardig','missTjitjih','stadionTugu','cipinangIndah',
  'grahaCijantung','satriaMandala','museumKata','museumSumut','museumTekstil','museumLayang','sumpahPemuda'
];
const catalog=siteCatalog({stops:{},routes:[]});
const find=id=>catalog.sites.find(site=>site.id===id);
await regional(catalog.sites);

test('all 21 destinations have a single menu entry, collection preset and bounded geometry at both detail levels',()=>{
  const places=ordered(resolveLandmarks(registered(),catalog));
  for(const id of ids){
    const site=find(id);
    assert.equal(catalog.sites.filter(s=>s.id===id).length,1,id);
    assert.equal(places.filter(p=>p.id===id).length,1,id);
    assert.ok(catalog.jumps.get(id).view.every(Number.isFinite),id);
    assert.ok(site.contains(site.x,site.z),id);
    for(const detail of [false,true]){
      const model=destination(site,detail);
      model.updateMatrixWorld(true);
      const bounds=site.bounds.clone().expandByScalar(.01);
      let triangles=0;
      model.traverse(mesh=>{
        if(!mesh.isMesh)return;
        const geo=mesh.geometry;
        geo.computeBoundingBox();
        const vertices=geo.attributes.position;
        assert.ok(vertices.array.every(Number.isFinite),id);
        for(let i=0;i<vertices.count;i++){
          const point=bounds.min.clone().fromBufferAttribute(vertices,i).applyMatrix4(mesh.matrixWorld);
          assert.ok(bounds.containsPoint(point),id+' '+point.toArray());
        }
        triangles+=geo.index.count/3;
        geo.dispose();
      });
      assert.ok(triangles>40,id);
    }
  }
});

test('replacement footprints preserve adjacent sites and gaps between Bidakara buildings',()=>{
  for(const id of ids){
    const a=find(id);
    for(const b of catalog.sites){
      if(a===b||!a.bounds.intersectsBox(b.bounds))continue;
      const {min,max}=a.bounds.clone().intersect(b.bounds);
      for(let x=Math.floor(min.x);x<=max.x;x++)for(let z=Math.floor(min.z);z<=max.z;z++)
        assert.ok(!a.contains(x,z)||!b.contains(x,z),id+' / '+b.id);
    }
  }
  for(const [x,z] of [[690,6698],[650,6576],[716,6591],[318,-1090],[310,-1038],[874,293]])
    assert.ok(coreSite(x,z),[x,z].join(','));
  assert.ok(!find('bidakara').contains(690,6648));
  assert.ok(!find('sumpahPemuda').contains(find('pertaKontinental').x,find('pertaKontinental').z));
});

test('mapped streets stay outside the new footprints, including Gatot Subroto and the stadium access lanes',()=>{
  const bytes=file=>gunzipSync(readFileSync(new URL('../'+mapPath(file),import.meta.url)));
  function unpack(file,count){
    const raw=bytes(file),end=4+raw.readUInt32LE(),meta=JSON.parse(raw.toString('utf8',4,end));
    return count===undefined?meta:decodeTile(meta,raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),end,count);
  }
  const core=decodeJakpus(bytes('regions/special-capital-region-of-jakarta/jakarta-pusat/map/core.bin.gz'));
  const maps=new Map();
  for(const id of ids){
    const site=find(id),{area,bounds:{min,max}}=site;
    const folder=!area||area==='bandung'?'metro':'metro-'+area;
    if(!maps.has(folder))maps.set(folder,unpack('data/'+folder+'.bin.gz').tiles);
    function check(cls,p){
      if(cls>=7)return;
      for(let i=2;i<p.length;i+=2){
        const x=p[i-2],z=-p[i-1],u=p[i],v=-p[i+1];
        if(Math.max(x,u)<min.x||Math.min(x,u)>max.x||Math.max(z,v)<min.z||Math.min(z,v)>max.z)continue;
        const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-z)));
        for(let j=0;j<=n;j++)assert.ok(!site.contains(x+(u-x)*j/n,z+(v-z)*j/n),id+' street '+cls);
      }
    }
    if(!area)for(const {cls,pts} of core.roads)check(cls,pts);
    for(const tile of maps.get(folder)){
      const [west,south,east,north]=tile.bounds;
      if(west>max.x||east<min.x||south>-min.z||north<-max.z)continue;
      for(const [cls,p] of unpack('assets/'+folder+'/metro-'+tile.id+'.bin.gz',tile.count).roads)check(cls,p);
    }
  }
});
