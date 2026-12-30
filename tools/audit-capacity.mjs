import {readFile} from 'node:fs/promises';
import {siteFiles} from './regions.mjs';
import {compact} from './compact-tiles.mjs';
import catalog from '../src/map-files.json' with {type:'json'};

// Run after npm run build. Only the Pages staging step writes compacted tiles.
const groups=new Map();
function record(name,source,published){
  const row=groups.get(name)??{files:0,source:0,published:0};
  row.files++;row.source+=source;row.published+=published;
  groups.set(name,row);
}
const tiles=new Set();
for(const [dir,ids] of Object.entries(catalog))if(dir.includes('/tiles/')){
  for(const id of ids.split(' '))tiles.add(dir+id+'.bin.gz');
}
const tasks=[];
for(const [path,size] of siteFiles()){
  const [root,folder]=path.split('/');
  if(tiles.delete(path))tasks.push([path,size,folder]);
  else record(root==='assets'?'assets/'+folder:root==='regions'?'regions/other':root==='data'?'data':'root',size,size);
}
if(tiles.size)throw Error('Missing tiles: '+tiles.size);
await Promise.all(Array.from({length:12},async()=>{
  while(tasks.length){
    const [path,size,province]=tasks.pop();
    const packed=compact(await readFile(path));
    record('tiles/'+province,size,packed.length);
  }
}));
console.log('group,files,source_bytes,published_bytes');
for(const [name,{files,source,published}] of [...groups].sort(([a],[b])=>a.localeCompare(b))){
  console.log([name,files,source,published].join(','));
}
