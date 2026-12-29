// Where the folders data/ and assets/{metro,landmarks,terrain} are served.
// Change this one value and build to move them: version-app.mjs copies it to
// sw.js and to the preloads in index.html. Another host must send the header
// Access-Control-Allow-Origin.
import catalog from './map-files.json' with {type:'json'};
import regions from './regions.json' with {type:'json'};
export const DATA_BASE='./';

// Keep the numeric IDs of new city-only maps local to their folder.
const paths=new Map();
for(const [dir,list] of Object.entries(catalog)){
  const kind=dir.split('/map/')[1].split('/')[0];
  for(const id of list.split(' ')){
    const key=kind+'/'+id;
    if(paths.has(key))throw Error('Duplicate city map file '+key);
    paths.set(key,dir);
  }
}
const folders=new Map(regions.filter(r=>r.mapFolder).map(r=>[r.id,r.mapFolder]));
// Keep logical names stable for saved trips, tile IDs and the island index.
export function mapPath(path){
  let m=/^data\/(metro|village|city|infra)-([a-z]+)\.bin\.gz$/.exec(path);
  if(m&&folders.has(m[2]))return folders.get(m[2])+(m[1]==='metro'?'overview':m[1])+'.bin.gz';
  m=/^assets\/metro-([a-z]+)\/metro-\1(\d+-\d+\.bin\.gz)$/.exec(path);
  if(m&&folders.has(m[1]))return folders.get(m[1])+'tiles/'+m[2];
  m=/^assets\/small-houses\/([a-z]+)-(-?\d+_-?\d+\.bin\.gz)$/.exec(path);
  if(m&&folders.has(m[1]))return folders.get(m[1])+'small-houses/'+m[2];
  const file=/^assets\/(metro(?:-[a-z]+)?|small-houses|landmarks)\/([\w-]+)\.bin\.gz$/.exec(path);
  if(file){
    const tile=file[1].startsWith('metro');
    const id=tile?file[2].slice(6):file[2];
    const dir=paths.get((tile?'tiles':file[1])+'/'+id);
    if(dir)return dir+id+'.bin.gz';
  }
  return path;
}
const versions=typeof __TERRAIN_VERSIONS__==='undefined'?{}:__TERRAIN_VERSIONS__;
export const dataUrl=path=>{
  const version=versions[path];
  return DATA_BASE+mapPath(path)+(version?'?v='+version:'');
};
