// Only rewrite the staged Pages artifact. Source tiles keep their editable format.
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import {isDeepStrictEqual} from 'node:util';
import {decodeTile} from '../src/metro.js';
import catalog from '../src/map-files.json' with {type:'json'};

export function compact(original){
  const raw=gunzipSync(original),start=4+raw.readUInt32LE();
  const meta=JSON.parse(raw.toString('utf8',4,start)),body=raw.subarray(start);
  if(!meta.roads||meta.planes||meta.packedRoads||body.length!==meta.count*12)return original;
  if(!meta.roads.length&&!body.length)return original;
  const roads=[];
  function put(n){
    while(n>=128){roads.push(128|(n&127));n>>>=7;}
    roads.push(n);
  }
  // Store the first point relative to the tile and the rest relative to the previous point.
  for(const road of meta.roads){
    const [kind,line]=road;
    if(road.length!==2||!Number.isInteger(kind)||kind<0||!Array.isArray(line))return original;
    put(kind);put(line.length);
    for(let i=0;i<line.length;i++){
      const delta=line[i]-(i>=2?line[i-2]:i?meta.y:meta.x);
      if(!Number.isSafeInteger(delta)||Math.abs(delta)>1e8)return original;
      put((delta<<1)^(delta>>31));
    }
  }
  const header={...meta};
  if(roads.length){delete header.roads;header.packedRoads=roads.length;}
  if(body.length)header.planes=true;
  const json=Buffer.from(JSON.stringify(header)),offset=4+json.length;
  const blocks=offset+roads.length+(offset+roads.length)%2;
  const data=Buffer.alloc(blocks+body.length);
  data.writeUInt32LE(json.length);json.copy(data,4);data.set(roads,offset);
  for(let i=0;i<12;i++)for(let j=0;j<meta.count;j++)data[blocks+i*meta.count+j]=body[j*12+i];
  let out=gzipSync(data,{level:9});
  // Smaller deflate blocks adapt to the different byte distributions of
  // coordinates, dimensions, angles and heights without changing the decoder.
  if(meta.count>=128){
    const small=gzipSync(data,{level:9,memLevel:4});
    if(small.length<out.length)out=small;
  }
  if(out.length>=original.length)return original;
  const decoded=decodeTile(JSON.parse(json),data.buffer,offset,meta.count);
  const bytes=Buffer.from(decoded.blocks.buffer,decoded.blocks.byteOffset,decoded.blocks.byteLength);
  delete decoded.blocks;
  if(!body.equals(bytes)||!isDeepStrictEqual(meta,decoded))throw Error('Tile round trip failed');
  return out;
}

// One cache entry per tile directory. Changing a tile invalidates that
// directory only. Never copy cached filenames into the publication tree.
const digest=data=>createHash('sha256').update(data).digest('hex');
export function compactFolder(cache,dir,ids,originals){
  const file=join(cache,digest(dir)+'.json');
  const input=digest(JSON.stringify([ids,originals.map(digest)]));
  try{
    const saved=JSON.parse(readFileSync(file,'utf8'));
    if(saved.input===input&&saved.tiles.length===ids.length&&
       saved.checksum===digest(input+JSON.stringify(saved.tiles))){
      return {hit:true,tiles:saved.tiles.map((value,i)=>value===null?originals[i]:Buffer.from(value,'base64'))};
    }
  }catch(error){
    if(error.code!=='ENOENT')console.warn('Rebuilding tile cache',dir,error.message);
  }
  const tiles=originals.map(compact);
  const encoded=tiles.map((tile,i)=>tile===originals[i]?null:tile.toString('base64'));
  writeFileSync(file,JSON.stringify({input,tiles:encoded,checksum:digest(input+JSON.stringify(encoded))}));
  return {hit:false,tiles};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const measure=process.argv.includes('--measure');
  const cache=!measure&&process.env.TILE_CACHE;
  if(cache)mkdirSync(cache,{recursive:true});
  let saved=0,count=0,reused=0;
  for(const [dir,list] of Object.entries(catalog)){
    if(!dir.includes('/tiles/'))continue;
    const ids=list.split(' ');
    const paths=ids.map(id=>(measure?'':'_site/')+dir+id+'.bin.gz');
    const originals=paths.map(path=>readFileSync(path));
    const {tiles,hit}=cache?compactFolder(cache,dir,ids,originals):{tiles:originals.map(compact)};
    if(hit)reused+=ids.length;
    tiles.forEach((packed,i)=>{
      if(!measure&&packed!==originals[i])writeFileSync(paths[i],packed);
      saved+=originals[i].length-packed.length;
      if(++count%25000===0)console.log(count,saved);
    });
  }
  console.log('Tiles',count,'reused',reused,'bytes saved',saved);
}
