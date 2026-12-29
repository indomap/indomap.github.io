// City sources keep complete tiles, junctions and power lines. Compose the
// camera's cross-city indexes at build time so a border needs one download.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync, gunzipSync } from 'node:zlib';

function unpack(file){
  const bytes=gunzipSync(readFileSync(file)),end=4+bytes.readUInt32LE();
  return {meta:JSON.parse(bytes.toString('utf8',4,end)),body:bytes.subarray(end)};
}
function ordered(parts,key){
  const rows=parts.flatMap(({meta})=>meta[key]??[]).sort(([a],[b])=>a-b);
  return rows.map(([i,value],index)=>{
    if(i!==index)throw Error('Missing or duplicate '+key+' record '+index);
    return value;
  });
}
function overview(header,parts){
  const [w,h]=header.grid,body=Buffer.alloc(w*h*2,Buffer.from([0,128]));
  const areas={...header.areas};
  for(const {meta,body:source} of parts){
    Object.assign(areas,meta.areas);
    let offset=0;
    for(const [x,y,width,height] of meta.blocks){
      if(x<0||y<0||x+width>w||y+height>h)throw Error('Invalid grid block');
      for(let j=y;j<y+height;j++){
        source.copy(body,2*(j*w+x),offset,offset+2*width);
        offset+=2*width;
      }
    }
    if(offset!==source.length)throw Error('Incorrect grid length');
  }
  const json=Buffer.from(JSON.stringify({...header,areas,tiles:ordered(parts,'tiles')}));
  const length=Buffer.alloc(4);
  length.writeUInt32LE(json.length);
  return Buffer.concat([length,json,body]);
}
const delta=values=>values.map((v,i)=>v-(values[i-1]??0));
function infrastructure(parts){
  const result={version:1};
  for(const [key,count] of Object.entries({toll:5,cross:6,ranks:4,signals:7,power:3})){
    const rows=ordered(parts,key);
    const cols=Array.from({length:count},(_,i)=>rows.map(row=>row[i]));
    if(key==='power'){
      result.power=[cols[0],cols[1].map(line=>line.length),delta(cols[1].flat()),delta(cols[2].flat())];
    }else{
      const [x,y,...rest]=cols;
      result[key]=[delta(x),delta(y),...key==='signals'?
        [rest[0].map(arms=>arms.length),...rest.slice(0,-1).map(c=>c.flat()),rest.at(-1).join('')]:rest];
    }
  }
  return result;
}
function merge(name,parts,header){
  if(name.startsWith('metro'))return overview(header,parts);
  if(name.startsWith('infra-'))return infrastructure(parts);
  if(name==='infrastructure.bin.gz'){
    for(const key of new Set(parts.flatMap(p=>Object.keys(p.meta))))header[key]=ordered(parts,key);
    return header;
  }
  const venues=name==='venues.bin.gz',tiles={},keys=parts[0].meta.keys;
  for(const {meta} of parts){
    if(!venues&&JSON.stringify(keys)!==JSON.stringify(meta.keys))throw Error(name+': inconsistent shop keys');
    for(const [id,rows] of Object.entries(venues?meta:meta.tiles)){
      if(Object.hasOwn(tiles,id))throw Error(name+': duplicate tile '+id);
      tiles[id]=rows;
    }
  }
  return venues?tiles:{keys,tiles};
}

export function buildLayers(root,cities){
  const files=new Map(),catalog={};
  for(const {province,slug} of cities){
    const folder='regions/'+province+'/'+slug,dir=join(root,folder,'layers');
    if(existsSync(dir))for(const file of readdirSync(dir).sort()){
      if(!file.endsWith('.bin.gz'))continue;
      if(!files.has(file))files.set(file,[]);
      files.get(file).push(join(dir,file));
    }
    for(const kind of ['tiles','tiles/east','small-houses','landmarks']){
      const path=folder+'/map/'+kind+'/';
      if(!existsSync(join(root,path)))continue;
      const ids=readdirSync(join(root,path)).filter(n=>n.endsWith('.bin.gz')).sort()
        .map(n=>n.slice(0,-7));
      if(ids.length)catalog[path]=ids.join(' ');
    }
  }
  for(const [file,paths] of files){
    const shared=join(root,'src/views',file);
    const value=merge(file,paths.map(unpack),existsSync(shared)?unpack(shared).meta:null);
    const data=Buffer.isBuffer(value)?value:Buffer.from(JSON.stringify(value));
    const out=join(root,'data',file),packed=gzipSync(data,{level:6});
    if(!existsSync(out)||!readFileSync(out).equals(packed))writeFileSync(out,packed);
  }
  writeFileSync(join(root,'src/map-files.json'),JSON.stringify(catalog)+'\n');
}
