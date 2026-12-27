import { build } from 'esbuild';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const dir='assets/modules';
const {metafile,outputFiles}=await build({entryPoints:{app:'src/main.js'},bundle:true,minify:true,write:false,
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
