import { splitBands } from '../src/detail-bands.js';
import { packMap } from './pack-map.mjs';
import { build } from 'esbuild';
import {gunzipSync} from 'node:zlib';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { regions } from '../src/regions.js';
import { KX, KY, LAT0, LON0 } from '../src/jakpus.js';

// Local Leaflet distribution for the standalone Pages demo.
mkdirSync('assets/leaflet',{recursive:true});
for(const file of ['leaflet.js','leaflet.css','images'])
  cpSync('node_modules/leaflet/dist/'+file,'assets/leaflet/'+file,{recursive:true});
cpSync('node_modules/leaflet/LICENSE','assets/leaflet/LICENSE.txt');
cpSync('LICENSE','assets/MIT.txt');
cpSync('node_modules/three/LICENSE','assets/three-LICENSE.txt');

const dir='assets/modules';
// The browser may still have the previous island outlines after a deployment.
const terrainFiles=['data/java.bin.gz','data/relief.bin.gz',
  ...readdirSync('assets/relief').filter(name=>name.endsWith('.bin.gz')).sort().map(name=>'assets/relief/'+name)];
const versions=Object.fromEntries(terrainFiles.map(path=>[path,
  createHash('sha256').update(readFileSync(path)).digest('hex').slice(0,10)]));
const readJson=file=>JSON.parse(readFileSync(file,'utf8'));
const tagged=readJson('src/building-tags.json'),traditional=readJson('src/mapped-houses.json');
const history=readJson('src/osm-history.json');
const comparison=history[0]?.comparison??[];
for(const row of history)delete row.comparison;
const coverage=[];
for(const [path,list] of Object.entries(readJson('src/map-files.json'))){
  if(!path.endsWith('/tiles/'))continue;
  const [,province,city]=path.split('/'),folder='regions/'+province+'/';
  const meta=readJson(folder+city+'/city.json'),ids=list.split(' ');
  const count=table=>ids.reduce((n,id)=>n+(table[id]?.length??0),0);
  const tile=ids.find(id=>tagged[id]||traditional[id])??ids[Math.floor(ids.length/2)];
  let [,lon,lat]=Object.values(meta.places??{})[0]??[];
  if(/\d+-\d+$/.test(tile)){
    const [x,y]=tile.match(/\d+/g).slice(-2).map(Number);
    lon=(x+.5)/16384*360-180;
    lat=Math.atan(Math.sinh(Math.PI*(1-2*(y+.5)/16384)))*180/Math.PI;
  }
  if(!Number.isFinite(lon)||!Number.isFinite(lat)){
    const raw=gunzipSync(readFileSync(path+tile+'.bin.gz'));
    const {x,y}=JSON.parse(raw.toString('utf8',4,4+raw.readUInt32LE()));
    lon=LON0+x/KX;lat=LAT0+y/KY;
  }
  coverage.push([readJson(folder+'province.json').name,meta.name,ids.length,count(tagged),count(traditional),lon,lat]);
}
const {metafile,outputFiles}=await build({entryPoints:{app:'src/main.js','assets/modules/leaflet':'src/leaflet-renderer.js'},bundle:true,minify:true,write:false,
  define:{__TERRAIN_VERSIONS__:JSON.stringify(versions)},
  // An array in define would put all districts in the shared startup chunk.
  plugins:[{name:'lazy-coverage',setup(builder){
    const bands=splitBands(readJson('src/local-details.json'));
    builder.onResolve({filter:/^detail-band:/},({path})=>({path:path.slice(12),namespace:'band'}));
    builder.onLoad({filter:/.*/,namespace:'band'},({path})=>({
      contents:JSON.stringify(bands.get(Number(path))),loader:'json'
    }));
    builder.onLoad({filter:/[\\/]src[\\/]tile-details\.js$/},()=>{
      const loaders=[...bands.keys()].map(k=>'"'+k+'":bandLoader(()=>import("detail-band:'+k+'"))');
      return {contents:`import {bandLoader,recordsIn} from './detail-bands.js';
        const loaders={${loaders.join(',')}};
        export const tileDetails=bounds=>recordsIn(bounds,loaders);`};
    });
    builder.onLoad({filter:/map-files\.json$/},({path})=>({
      contents:JSON.stringify(packMap(readJson(path))),loader:'json'
    }));
    builder.onLoad({filter:/osm-history\.json$/},()=>({contents:JSON.stringify(history),loader:'json'}));
    builder.onLoad({filter:/[\\/]src[\\/]coverage\.js$/},({path})=>({
      contents:readFileSync(path,'utf8').replace('__COVERAGE__',()=>JSON.stringify(coverage))
        .replace('__COMPARISON__',()=>JSON.stringify(comparison))
    }));
  }}],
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
