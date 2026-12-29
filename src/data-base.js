// Where the folders data/ and assets/{metro,landmarks,terrain} are served.
// Change this one value and build to move them: version-app.mjs copies it to
// sw.js and to the preloads in index.html. Another host must send the header
// Access-Control-Allow-Origin.
import regions from './regions.json' with {type:'json'};
export const DATA_BASE='./';

const folders=new Map(regions.filter(r=>r.mapFolder).map(r=>[r.id,r.mapFolder]));
// Keep logical names stable for saved trips, tile IDs and the island index.
export function mapPath(path){
  let m=/^data\/(metro|village|city|infra)-([a-z]+)\.bin\.gz$/.exec(path);
  if(m&&folders.has(m[2]))return folders.get(m[2])+(m[1]==='metro'?'overview':m[1])+'.bin.gz';
  m=/^assets\/metro-([a-z]+)\/metro-\1(\d+-\d+\.bin\.gz)$/.exec(path);
  if(m&&folders.has(m[1]))return folders.get(m[1])+'tiles/'+m[2];
  m=/^assets\/small-houses\/([a-z]+)-(-?\d+_-?\d+\.bin\.gz)$/.exec(path);
  if(m&&folders.has(m[1]))return folders.get(m[1])+'small-houses/'+m[2];
  return path;
}
export const dataUrl=path=>DATA_BASE+mapPath(path);
