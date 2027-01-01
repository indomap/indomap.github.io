import * as THREE from 'three';
import { Viewport } from './viewport.js';
import { dataUrl } from './data-base.js';

async function unpack(url,signal,base) {
  if(base)url=new URL(url,base);
  const response=await fetch(url,{signal});
  if(!response.ok)throw Error('Gagal memuat '+url);
  const raw=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const length=new DataView(raw).getUint32(0,true);
  const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,4,length)));
  return {meta,raw,offset:4+length};
}

export function restoreGrades(tiles){
  for(const [name,rows] of Object.entries(tiles)){
    if(!Array.isArray(rows))continue;
    const profiles=tiles[name]={};
    let index=0;
    for(const [delta,lanes,flags,cm,...other] of rows){
      for(let i=0;i<cm.length;i++)cm[i]/=100;
      profiles[index+=delta]=[lanes,flags,cm,...other];
    }
  }
  return tiles;
}

// The first map. Its description is only the first part of the file, so it can be
// used while the rest is on its way: the grid, `mask`, is there after `full`.
export async function loadRegion() {
  const profiles=fetch(dataUrl('data/grades.bin.gz')).then(response=>{
    if(!response.ok)throw Error('Gagal memuat elevasi jalan regional');
    return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
  });
  const response=await fetch(dataUrl('data/metro.bin.gz'));
  if(!response.ok)throw Error('Gagal memuat data/metro.bin.gz');
  const reader=response.body.pipeThrough(new DecompressionStream('gzip')).getReader();
  const chunks=[];
  let size=0;
  const read=async least=>{
    while(size<least){
      const {done,value}=await reader.read();
      if(done)break;
      chunks.push(value);size+=value.length;
    }
  };
  const joint=(from,to)=>{
    const out=new Uint8Array(to-from);
    let at=0;
    for(const c of chunks){
      if(at+c.length>from&&at<to)out.set(c.subarray(Math.max(0,from-at),to-at),Math.max(0,at-from));
      at+=c.length;
    }
    return out;
  };
  await read(4);
  const offset=4+new DataView(joint(0,4).buffer).getUint32(0,true);
  await read(offset);
  if(size<offset)throw Error('Ukuran indeks Jabodetabek salah');
  const meta=JSON.parse(new TextDecoder().decode(joint(4,offset)));
  const [w,h]=meta.grid;
  meta.full=(async()=>{
    await read(Infinity);
    if(size!==offset+2*w*h)throw Error('Ukuran indeks Jabodetabek salah');
    meta.mask=joint(offset,size);
    chunks.length=0;
    if(meta.planes)meta.mask=pairs(meta.mask);
    return meta;
  })();
  // Whoever needs the grid hears about a failure.
  meta.full.catch(()=>{});
  const grades=restoreGrades(await profiles);
  for(const tile of meta.tiles)tile.grades=grades[tile.id];
  return meta;
}

function unpackRing(text){
  const ring=[];
  let value=0,bits=0;
  for(let i=0;i<text.length;i++){
    const code=text.charCodeAt(i);
    if(code>=93){value|=(code-93)<<bits;bits+=5;continue;}
    value|=(code-60)<<bits;
    ring.push((value>>>1)^-(value&1));
    value=bits=0;
  }
  return ring;
}

export function restoreOutlines(meta) {
  for(const part of meta.regions??[])if(part.landPacked||part.landDeltas){
    part.land=part.landPacked?.map(unpackRing)??part.landDeltas;
    for(const ring of part.land)for(let i=2;i<ring.length;i++)ring[i]+=ring[i-2];
    delete part.landDeltas;
    delete part.landPacked;
  }
}

function pairs(planes) {
  const n=planes.length/2,out=new Uint8Array(n*2);
  for(let i=0;i<n;i++){out[i*2]=planes[i];out[i*2+1]=planes[n+i];}
  return out;
}

// An overview with its grid: 'java' for the whole island, 'metro' or
// 'metro-<name>' for a region in detail.
export async function loadOverview(name,signal,base) {
  const {meta,raw,offset}=await unpack(dataUrl('data/'+name+'.bin.gz'),signal,base);
  restoreOutlines(meta);
  const [w,h]=meta.grid;
  if(raw.byteLength!==offset+2*w*h)throw Error('Ukuran indeks '+name+' salah');
  meta.mask=new Uint8Array(raw,offset);
  // The island has its two layers one after the other, which packs smaller.
  if(name==='java'||meta.planes)meta.mask=pairs(meta.mask);
  return meta;
}

// How far a region [west, south, east, north] is from a point of view.
const gap=([x0,n0,x1,n1],{x,z})=>Math.hypot(Math.max(x0-x,0,x-x1),Math.max(n0+z,0,-z-n1));

// Fine overviews come when the camera gets near a region and go when it is far
// away. Until then the coarse one of the whole island shows there. `open` puts
// the loaded data to use and returns what undoes it.
export function streamOverviews(regions,load=loadOverview) {
  const slots=regions.map(region=>({...region}));
  // `ahead` is where a flight ends, so its region can come early.
  function update(target,size,ahead,now=performance.now()) {
    // From higher up one pixel is wider than a cell of the coarse grid.
    const near=size>360000 ? 0 : 25000+size*.75;
    for(const slot of slots) {
      const distance=Math.min(gap(slot.bounds,target),ahead?gap(slot.bounds,ahead):Infinity);
      if(!near || distance>near*1.6) {
        slot.request?.abort();
        slot.request=null;
        slot.close?.();
        slot.close=null;
      } else if(distance<near && !slot.close && !slot.request && !(slot.retry>now)) {
        const request=slot.request=new AbortController();
        load(slot.file,request.signal).then(data=>{
          if(!request.signal.aborted)slot.close=slot.open(data);
        }).catch(error=>{
          if(request.signal.aborted)return;
          console.warn('Wilayah belum tersedia',slot.file,error);
          slot.retry=performance.now()+15000;
        }).finally(()=>{if(slot.request===request)slot.request=null;});
      }
    }
  }
  update.busy=()=>slots.some(slot=>slot.request);
  return update;
}

// Tiles of a later region lie in a folder of its own.
export const tileUrl=({id,folder='metro'})=>dataUrl('assets/'+folder+'/metro-'+id+'.bin.gz');

// Regional venue footprints belong to the numbered outer Jakarta tiles.
// Share the request across tiles, independent of any one tile's cancellation.
let venues;
export async function loadVenues(entry) {
  if(!/^\d+-/.test(entry.id))return;
  venues??=fetch(dataUrl('data/venues.bin.gz')).then(response=>{
    if(!response.ok)throw Error('Gagal memuat tapak bangunan');
    return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
  }).catch(error=>{
    venues=null;
    console.warn('Menggunakan bangunan dasar untuk lokasi regional',error);
    return {};
  });
  entry.venues=(await venues)[entry.id];
}

export async function loadTile(entry,signal,base) {
  const {meta,raw,offset}=await unpack(tileUrl(entry),signal,base);
  return decodeTile(meta,raw,offset,entry.count);
}

export function decodeTile(meta,raw,offset,count){
  if(meta.packedRoads){
    const bytes=new Uint8Array(raw),end=offset+meta.packedRoads;
    delete meta.packedRoads;
    const read=()=>{
      let n=0;
      for(let shift=0;shift<32;shift+=7){
        if(offset>=end)throw Error('Data jalan terpotong');
        const byte=bytes[offset++];
        n|=(byte&127)<<shift;
        if(byte<128)return n;
      }
      throw Error('Koordinat jalan salah');
    };
    meta.roads=[];
    while(offset<end){
      const kind=read(),length=read(),line=[];
      for(let i=0;i<length;i++){
        const n=read();
        line.push((i>=2?line[i-2]:i?meta.y:meta.x)+((n>>>1)^-(n&1)));
      }
      meta.roads.push([kind,line]);
    }
  }
  offset+=offset%2;
  if(meta.count!==count || raw.byteLength!==offset+12*meta.count)throw Error('Ukuran petak salah');
  if(meta.planes){
    delete meta.planes;
    const source=new Uint8Array(raw,offset),blocks=new Uint8Array(source.length);
    for(let i=0;i<12;i++)for(let j=0;j<count;j++)blocks[j*12+i]=source[i*count+j];
    meta.blocks=new Int16Array(blocks.buffer);
  }else meta.blocks=new Int16Array(raw,offset);
  return meta;
}

// Views of more metres than this show the overview without tiles.
export const TILES=15000;
export function selectTiles(entries,target,view,boxes=new Map(),active) {
  if(view.height>TILES)return [];
  const candidates=[];
  // The phone's default power profile still needs the local streetscape.
  // Keep full footprints only near the focus, with the same 20-tile cap.
  const local=view.eco ? view.phone && view.height<=3500 : view.height<=4200;
  const range=view.range??1,near=(view.eco?1350:2000)*range;
  const distant=10000*(.8+.2*range);
  for(const entry of entries) {
    let box=entry.box;
    if(!box){
      const [x0,n0,x1,n1]=entry.bounds;
      // Reject distant tiles before allocating a box or sampling relief.
      const reach=TILES+180;
      if(target.x<x0-reach||target.x>x1+reach||-target.z<n0-reach||-target.z>n1+reach)continue;
      box=boxes.get(entry);
      if(!box){
        box=new THREE.Box3(new THREE.Vector3(x0,0,-n1),new THREE.Vector3(x1,420,-n0)).expandByScalar(180);
        boxes.set(entry,box);
      }
    }
    const distance=box.distanceToPoint(target);
    if(distance>TILES)continue;
    if(!view.tall.intersectsBox(box) && !view.world.intersectsBox(box))continue;
    // Give the current mesh a small overlap band while zooming or orbiting.
    const previous=active?.get(entry.id)?.tier;
    const detailed=previous===1&&(!view.eco||view.phone);
    const retain=previous<3?1.06:1;
    const close=local||detailed&&view.height<(view.eco?3700:4450);
    const tier=distance>5000*range*retain || view.height>distant*retain ? 3 :
      close && distance<=near*(detailed?1.08:1) ? 1 : 2;
    candidates.push({entry,distance,tier});
  }
  // In street view several padded tiles can include the camera. Load the
  // one underfoot first, then the ones along the sightline.
  if(view.eye&&view.depth){
    const {x,z}=view.eye,d=view.depth;
    for(const item of candidates){
      if(!item.entry.bounds)continue;
      const [w,s,e,n]=item.entry.bounds;
      const dx=(w+e)/2-x,dz=-(s+n)/2-z;
      item.priority=x>=w&&x<=e&&-z>=s&&-z<=n?-1:
        item.distance+180*(1-(dx*d.x+dz*d.z)/Math.max(1,Math.hypot(dx,dz)));
    }
  }
  return candidates.sort((a,b)=>(a.priority??a.distance)-(b.priority??b.distance)).slice(0,view.eco?20:Math.round(48*range));
}

// The manifest stays resident. Geometry, traffic indexes and compressed
// payloads belong to a single tile and are detached together on eviction.
export function streamDistricts(tiles,mount,load=loadTile) {
  let entries=tiles.slice();
  const boxes=new Map();
  const active=new Map();
  function evict(id){
    const slot=active.get(id);
    if(!slot)return;
    slot.request?.abort();
    slot.layers?.clear();
    slot.dispose?.();
    active.delete(id);
  }
  let pending=0, wanted=[], grown=false, dropped=false;
  async function fetchTile(slot) {
    const request=slot.request=new AbortController();
    pending++;
    try {
      const data=await load(slot.entry,request.signal);
      if(!request.signal.aborted)slot.data=data;
    } catch(error) {
      if(!request.signal.aborted) {
        console.warn('Petak belum tersedia',slot.entry.id,error);
        slot.retry=performance.now()+15000;
      }
    } finally {
      slot.request=null;
      pending--;
    }
  }
  function update(view,target,changed,traveling=false,due=Infinity) {
    let dirty=dropped;
    dropped=false;
    if(changed || grown) {
      grown=false;
      if(view.height>TILES)boxes.clear();
      else for(const [entry,box] of boxes)if(box.distanceToPoint(target)>TILES*1.5)boxes.delete(entry);
      wanted=selectTiles(entries,target,view,boxes,active);
      const keep=new Set(wanted.map(w=>w.entry.id));
      for(const id of active.keys())if(!keep.has(id)) {
        evict(id);
        dirty=true;
      }
      for(const {entry,tier} of wanted) {
        let slot=active.get(entry.id);
        if(!slot)active.set(entry.id,slot={entry:{...entry}});
        slot.tier=tier;
        if(slot.layers && slot.layers.update(view,due,dirty))dirty=true;
      }
    } else for(const {entry} of wanted){
      const {layers}=active.get(entry.id);
      if(layers?.waiting && layers.update(view,due,dirty))dirty=true;
    }
    if(traveling)return dirty;
    let mounted=0;
    const now=performance.now();
    for(const {entry} of wanted) {
      const slot=active.get(entry.id);
      if(slot.layers || slot.request || slot.retry>now)continue;
      if(slot.data) {
        if(mounted>=1 || dirty && performance.now()>=due)continue;
        slot.layers=new Viewport();
        slot.dispose=mount(slot.data,slot.layers,slot);
        slot.data=null;
        slot.layers.update(view,due);
        dirty=true;
        mounted++;
      } else if(pending<4)fetchTile(slot);
    }
    return dirty;
  }
  update.add=tiles=>{entries=entries.concat(tiles);grown=true;};
  update.drop=tiles=>{
    const gone=new Set(tiles.map(t=>t.id));
    for(const id of gone)if(active.has(id)){
      evict(id);
      dropped=true;
    }
    for(const entry of boxes.keys())if(gone.has(entry.id))boxes.delete(entry);
    wanted=wanted.filter(w=>!gone.has(w.entry.id));
    entries=entries.filter(e=>!gone.has(e.id));
    grown=true;
  };
  update.resident=()=>active.size;
  update.loadedBlocks=()=>Array.from(active.values(),slot=>slot.roofs).filter(Boolean);
  update.busy=()=>wanted.some(({entry})=>{
    const slot=active.get(entry.id);
    return slot&&(slot.layers?slot.layers.waiting:!(slot.retry>performance.now()));
  });
  return update;
}
