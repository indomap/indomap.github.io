import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { regions } from '../src/regions.js';
import { KX, KY, LAT0, LON0 } from '../src/jakpus.js';

// Local Leaflet distribution for the standalone Pages demo.
mkdirSync('assets/leaflet',{recursive:true});
for(const file of ['leaflet.js','leaflet.css','images'])
  cpSync('node_modules/leaflet/dist/'+file,'assets/leaflet/'+file,{recursive:true});
cpSync('node_modules/leaflet/LICENSE','assets/leaflet/LICENSE.txt');

const dir='assets/modules';
// The browser may still have the previous island outlines after a deployment.
const terrainFiles=['data/java.bin.gz','data/relief.bin.gz',
  ...readdirSync('assets/relief').filter(name=>name.endsWith('.bin.gz')).sort().map(name=>'assets/relief/'+name)];
const versions=Object.fromEntries(terrainFiles.map(path=>[path,
  createHash('sha256').update(readFileSync(path)).digest('hex').slice(0,10)]));
const {metafile,outputFiles}=await build({entryPoints:{app:'src/main.js','assets/modules/leaflet':'src/leaflet-renderer.js'},bundle:true,minify:true,write:false,
  define:{__TERRAIN_VERSIONS__:JSON.stringify(versions)},
  splitting:true,format:'esm',target:'es2020',outdir:'.',chunkNames:dir+'/[name]-[hash]',metafile:true});
mkdirSync(dir,{recursive:true});
// A lightweight search index for the playground, independent of the diorama UI.
const places=[
  ['Stasiun Gambir, Jakarta',-6.17656,106.83066,19],
  ['PGN Pusat, Jakarta',+(LAT0+2372/KY).toFixed(6),+(LON0-2222.5/KX).toFixed(6),19],
  ['Monas, Jakarta',-6.17539,106.82715,18],
  ['Simpang Semanggi, Jakarta',-6.21943,106.81247,17],
  ['Masjid Istiqlal, Jakarta',-6.17017,106.83139,17],
  ['Bundaran HI, Jakarta',-6.195,106.823,18]
];
for(const region of JSON.parse(readFileSync('src/models/regions.json'))){
  for(const {name,x,z,group} of region.landmarks)
    places.push([group?name+', '+group:name,+(LAT0-z/KY).toFixed(6),+(LON0+x/KX).toFixed(6),17]);
}
for(const region of Object.values(regions)){
  for(const [name,lng,lat,metres] of Object.values(region.places??{}))
    places.push([name,lat,lng,Math.max(9,Math.min(17,Math.round(Math.log2(90000000/metres))))]);
}
writeFileSync(dir+'/leaflet-places.js','export default '+JSON.stringify(places)+';\n');
// Three.js embeds multiline GLSL strings in the shared module.
for(const file of outputFiles){
  const text=file.text.replace(/[ \t]+\n/g,'\n').replace(/^ +(?=\t)/gm,'');
  writeFileSync(file.path,text);
}
for(const name of readdirSync(dir)){
  const path=dir+'/'+name;
  if(/^[\w-]+-[A-Z0-9]{8}\.js$/.test(name)&&!metafile.outputs[path])rmSync(path);
}

// Let the page ask for all modules of app.js at once, not after reading app.js.
const first=new Set(),visit=path=>{for(const {path:next,kind} of metafile.outputs[path].imports)
  if(kind==='import-statement'&&!first.has(next)){first.add(next);visit(next);}};
visit('app.js');
const page=readFileSync('index.html','utf8');
const listed=[...first].sort((a,b)=>metafile.outputs[b].bytes-metafile.outputs[a].bytes).map(path=>`<link rel="modulepreload" href="./${path}">\n`).join('');
const next=page.replace(/(<link rel="modulepreload" href="\.\/app\.js[^>]*>\n)(?:<link rel="modulepreload" href="\.\/assets\/modules\/[^>]*>\n)*/,(_,app)=>app+listed);
if(!next.includes(listed))throw Error('Pramuat app.js di index.html tidak ditemukan');
if(next!==page)writeFileSync('index.html',next);
