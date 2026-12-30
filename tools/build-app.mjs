import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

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
