// Resolve city caches and shared indexes for the app, offline worker and Pages.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import catalog from '../src/map-files.json' with {type:'json'};
import { regions } from '../src/regions.js';

export const root=fileURLToPath(new URL('../',import.meta.url));
const cityFolders=new Set(Object.keys(catalog).map(path=>path.split('/').slice(0,4).join('/')+'/'));
for(const region of regions)if(region.mapFolder)cityFolders.add(region.mapFolder);
const maps=[...cityFolders].map(path=>[path,'city-'+path.split('/')[2]]);
const jakarta=['regions/special-capital-region-of-jakarta/coverage.bin.gz','regions/special-capital-region-of-jakarta/landmarks.json'];
export function tileNames(id){
  return Object.entries(catalog).filter(([dir])=>dir.includes('/tiles/'))
    .flatMap(([,ids])=>ids.split(' ')).filter(key=>key.match(/^[a-z]+/)?.[0]===id)
    .map(key=>'metro-'+key+'.bin.gz');
}
const first=[
  ...regions.filter(r=>r.overview?.startsWith('metro-')).map(r=>['data/'+r.overview+'.',r.id]),
  ...maps,...jakarta.map(path=>[path,'jabodetabek']),
  ['assets/model/events-','events'],
  // The coarse overview of the whole island changes with every region.
  ['data/java.','java'],
  ...regions.filter(r=>r.tiles).flatMap(r=>[['assets/metro/metro-'+r.tiles,r.id],
    ...r.overview==='metro' ? [] : [['data/'+r.overview+'.',r.id]]]),
  // Traffic lights, crossings and power lines, see build_region_infrastructure.py.
  ...regions.map(r=>['data/infra-'+r.id+'.',r.id]),
  // Landmark models, see build-models.mjs.
  ...regions.map(r=>['assets/model/'+r.id+'.',r.id]).filter(([path])=>existsSync(join(root,path+'js'))),
  // Shops and restaurants, see build_city.py.
  ...regions.map(r=>r.id==='metro'?'jabodetabek':r.id).map(id=>['data/city-'+id+'.',id]).filter(([path])=>existsSync(join(root,path+'bin.gz'))),
  // Village mosques, schools and mills, see build_village.py.
  ...regions.map(r=>r.id==='metro'?'jabodetabek':r.id).map(id=>['data/village-'+id+'.',id]).filter(([path])=>existsSync(join(root,path+'bin.gz'))),
  // Small houses of the countryside, see build_small_houses.py.
  ...regions.map(r=>r.id==='metro'?'jabodetabek':r.id).map(id=>['assets/small-houses/'+id+'-',id]),
  ['assets/metro/','jabodetabek'],['assets/landmarks/','jabodetabek']
];

export function prefixes(at=root){
  const later=readdirSync(join(at,'assets')).filter(name=>/^metro-[a-z0-9-]+$/.test(name)).sort();
  return [...later.flatMap(name=>[['assets/'+name+'/',name.slice(6)],['data/'+name+'.',name.slice(6)]]),...first];
}
// Files of the page and data that every region needs are 'shared'.
export const regionOf=(path,table)=>table.find(([prefix])=>path.startsWith(prefix))?.[1]??'shared';

const pages=['index.html','404.html','licensing.html','favicon.ico','visits.js','embed.js','leaflet-indomap.js','leaflet/index.html','leaflet/demo.html','leaflet/playground.html','leaflet/playground.js','leaflet/playground.css','leaflet/renderer.js','leaflet/language.js','leaflet/controls.js','leaflet/controls.css','app.js','sw.js','robots.txt','sitemap.xml','THIRD_PARTY_NOTICES.txt'];

const walk=(at,dir)=>readdirSync(join(at,dir),{withFileTypes:true}).flatMap(f=>{
  const path=(dir?dir+'/':'')+f.name;
  return f.isDirectory()?walk(at,path):[path];
}).sort();

// Stays in the repository for the build scripts; the workflow leaves it out.
export const PRIVATE=['regions/special-capital-region-of-jakarta/buildings.bin.gz'];

// What the published site holds, as [path, bytes]. A prepared site has no src.
// Before the build is done, the pages it makes are not there yet.
export function siteFiles(at=root){
  const cities=[...cityFolders].flatMap(path=>existsSync(join(at,path))?
    walk(at,path.slice(0,-1)).filter(file=>file.endsWith('.bin.gz')):[]);
  const files=existsSync(join(at,'src'))?[...pages.filter(path=>existsSync(join(at,path))),
    ...walk(at,'assets'),...walk(at,'data'),...cities,...jakarta]:walk(at,'');
  return files.map(path=>[path,statSync(join(at,path)).size]);
}

// GitHub shows and checks out large folders slowly, so a folder has a limit.
export const MOST=3000;

export function crowded(files){
  const count={};
  for(const [path] of files){const dir=path.slice(0,Math.max(0,path.lastIndexOf('/')));count[dir]=(count[dir]??0)+1;}
  return Object.entries(count).filter(([dir,n])=>n>MOST).map(([dir,n])=>`${dir}: ${n} berkas, paling banyak ${MOST}`);
}

export function summary(files,table){
  const total={bytes:0,files:files.length,regions:{}};
  for(const [path,bytes] of files){
    const row=total.regions[regionOf(path,table)]??={bytes:0,files:0};
    row.bytes+=bytes;row.files++;total.bytes+=bytes;
  }
  return total;
}
