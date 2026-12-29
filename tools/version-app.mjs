// Give every build of app.js its own address in index.html, so a browser never
// pairs a new page with an app.js from its cache. sw.js gets the same address
// and one version per region, so its copies of a region only go when the files
// of that region change. The address of the map files comes from data-base.js.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { DATA_BASE } from '../src/data-base.js';
import { writeMenu } from '../src/regions.js';
import { prefixes, regionOf, siteFiles } from './regions.mjs';

const root=new URL('../',import.meta.url);
const fromDisk=name=>readFileSync(new URL(name,root));
const digest=parts=>{
  const hash=createHash('sha256');
  for(const part of parts)hash.update(part);
  return hash.digest('hex').slice(0,10);
};
const stamped=/^const VERSION=.*\n.*\n.*$/m;

export function stamps({read=fromDisk,base=DATA_BASE,paths=siteFiles()}={}){
  const app='./app.js?v='+digest([read('app.js')]);
  const html=writeMenu(read('index.html').toString()).replace(/\.\/app\.js(\?v=\w+)?(?=["'])/g,app)
    .replace(/(<link rel="preload" href=")[^"]*(?=regions\/)/g,(_,tag)=>tag+base);
  const table=prefixes(),parts={shared:[]},files={};
  // Numeric filenames are not stable identifiers. Hash the actual bytes,
  // and only fetch a manifest when replacing an existing regional cache.
  for(const [path] of paths)if(/^(data|assets|regions)\/.*\.(gz|webp|json|js)$/.test(path)&&!path.startsWith('assets/versions/')){
    const name=regionOf(path,table),bytes=read(path);
    (parts[name]??=[]).push(path,bytes);
    (files[name]??={})[path]=digest([bytes]);
  }
  const maps=Object.fromEntries(Object.entries(parts).map(([name,list])=>[name,digest(list)]));
  const version=digest([html,read('assets/icons/site.webmanifest'),read('assets/icons/favicon.svg'),read('assets/icons/icon-192.png'),read('src/sw.js').toString().replace(stamped,'')]);
  return {app,html,maps,files,lines:`const VERSION='${version}',APP='${app}';\nconst MAPS=${JSON.stringify(maps)},PREFIXES=${JSON.stringify(table)};\nconst DATA=${JSON.stringify(base)};`};
}

// Store the shared directory once for thousands of neighbouring tiles.
export function manifest(version,entries){
  const folders=Object.create(null);
  for(const [path,hash] of Object.entries(entries)){
    const start=path.lastIndexOf('/')+1;
    (folders[path.slice(0,start)]??=Object.create(null))[path.slice(start)]=hash;
  }
  return {version,folders};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  // Pages compacts the copied tiles. Stamp exactly the bytes served to offline clients.
  const target=process.argv[2]==='_site'?new URL('_site/',root):root;
  // Read the many small city tiles concurrently, retaining the sorted hashing order.
  const paths=siteFiles(),tiles=new Map(),queue=paths.filter(([path])=>path.includes('/map/tiles/')).values();
  await Promise.all(Array.from({length:16},async()=>{
    for(const [path] of queue)tiles.set(path,await readFile(new URL(path,target)));
  }));
  const read=name=>name==='src/sw.js'?fromDisk(name):tiles.get(name)??readFileSync(new URL(name,target));
  const page=read('index.html').toString(),worker=read('src/sw.js').toString(),{app,html,lines,files,maps}=stamps({read,paths});
  mkdirSync(new URL('assets/versions/',target),{recursive:true});
  for(const [name,entries] of Object.entries(files)){
    writeFileSync(new URL('assets/versions/'+name+'.json',target),JSON.stringify(manifest(maps[name],entries))+'\n');
  }
  if(html.split(app).length!==3)throw Error('Alamat app.js di index.html tidak sesuai');
  if(!stamped.test(worker))throw Error('Baris versi di sw.js tidak ditemukan');
  if(html!==page)writeFileSync(new URL('index.html',target),html);
  writeFileSync(new URL('sw.js',target),worker.replace(stamped,()=>lines));
}
