// Make index.html from its template src/index.html, with src/view-size.js
// inline to undo the browser zoom before the first paint. The first step of
// the build: build-app.mjs and version-app.mjs fill in the rest of index.html.
import { buildSync } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';
import { mapStats, writeAbout } from './build-about.mjs';

const file=new URL('../index.html',import.meta.url),html=readFileSync(new URL('../src/index.html',import.meta.url),'utf8');
const newline=html.includes('\r\n')?'\r\n':'\n';
const code=buildSync({entryPoints:[fileURLToPath(new URL('../src/view-size.js',import.meta.url))],
  bundle:true,minify:true,write:false,format:'iife',target:'es2020'}).outputFiles[0].text.trim();
const start='<!-- view-size:start -->',end='<!-- view-size:end -->',from=html.indexOf(start),to=html.indexOf(end);
if(from<0||to<from)throw Error('Penanda view-size tidak ditemukan');
const output=html.slice(0,from+start.length)+newline+'<script>'+code+'</script>'+newline+html.slice(to);
const meadow=readFileSync(new URL('../src/meadow.webp',import.meta.url)).toString('base64');
const page=output.replace('url("./meadow.webp")',`url("data:image/webp;base64,${meadow}")`);
writeFileSync(file,writeAbout(page,mapStats(new URL('../',import.meta.url))));
