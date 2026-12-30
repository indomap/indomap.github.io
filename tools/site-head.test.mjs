import { icons, wordIcon } from '../src/icons.js';
import { createHash } from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const root=new URL('../',import.meta.url);
const read=file=>readFileSync(new URL(file,root),'utf8');

test('icons and the link preview point to published files',()=>{
  for(const page of ['index.html','404.html']){
    const files=[...read(page).matchAll(/<link rel="(?:icon|apple-touch-icon|manifest)" href="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(files.shift(),'/favicon.ico');
    assert.equal(files.length,4,page);
    for(const file of files)assert.ok(file.startsWith(page==='404.html'?'/assets/':'assets/')&&existsSync(new URL(file.replace(/^\//,''),root)),file);
  }
  const ico=readFileSync(new URL('favicon.ico',root));
  assert.equal(ico.readUInt16LE(2),1);
  assert.equal(ico.readUInt16LE(4),3);
  assert.deepEqual([6,22,38].map(i=>[ico[i],ico[i+1]]),[[16,16],[32,32],[48,48]]);
  const folder=new URL('assets/icons/',root);
  for(const {src} of JSON.parse(read('assets/icons/site.webmanifest')).icons)assert.ok(existsSync(new URL(src,folder)),src);
  const html=read('index.html'),site=html.match(/<link rel="canonical" href="([^"]+)"/)[1];
  const image=html.match(/<meta property="og:image" content="([^"]+)"/)[1];
  assert.ok(image.startsWith(site));
  const bytes=readFileSync(new URL(image.slice(site.length),root));
  assert.ok(bytes.length<300_000);
});

test('questions use the app dialog, not the browser one',()=>{
  for(const file of readdirSync(new URL('src/',root)).filter(f=>f.endsWith('.js')))
    assert.doesNotMatch(read('src/'+file),/(?<![\w.])(?:window\.)?(?:confirm|alert|prompt)\(/,file);
});

test('the page asks for the app.js that belongs to it',()=>{
  const read=name=>readFileSync(new URL('../'+name,import.meta.url));
  const version=createHash('sha256').update(read('app.js')).digest('hex').slice(0,10);
  const asked=[...read('index.html').toString().matchAll(/\.\/app\.js[^"']*/g)].map(m=>m[0]);
  assert.deepEqual(asked,Array(2).fill('./app.js?v='+version));
});

test('every icon named in the page exists',()=>{
  const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
  for(const [,name] of read('index.html').matchAll(/data-icon="([\w-]+)"/g))
    assert.ok(icons[name],name);
  for(const [name,path] of Object.entries(icons))assert.match(path,/^M[\d\sA-Za-z.,-]+$/,name);
});

test('every button carries a picture',()=>{
  const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
  // Live has a lamp, the dialog and the pause button get theirs from the code.
  const own=/id="(live|arcStop)"|data-city=/;
  const page=read('index.html').replace(/<script[\s\S]*?<\/script>/g,'');
  for(const [all,set,inside] of page.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g))
    assert.ok(/data-icon=/.test(set)||inside.includes('<svg')||own.test(set),all);
  for(const file of ['games.js','arcade/index.js','arcade/daily.js','arcade/route.js'])
    for(const [,text] of read('src/'+file).matchAll(/\bbutton\((?:[^'(),]*\?)?'([^']+)'/g))assert.ok(wordIcon(text),file+' '+text);
  for(const file of ['games.js','tour.js','pwa.js','dialog.js'])
    for(const [,text] of read('src/'+file).matchAll(/\b(?:yes|no):'([^']+)'/g))assert.ok(wordIcon(text),file+' '+text);
});

test('the about popup lists all provinces and only mapped provinces can open',async()=>{
  const {provinces}=await import('../src/about.js');
  const html=read('index.html').split('<dialog id="about"')[1].split('</dialog>')[0];
  assert.equal(provinces.length,38);
  assert.equal(new Set(provinces.map(([name])=>name)).size,38);
  const active=provinces.flatMap(([,view],i)=>view?[String(i)]:[]);
  assert.equal(active.length,38);
  assert.deepEqual([...html.matchAll(/data-province="(\d+)"/g)].map(m=>m[1]),active);
  assert.equal([...html.matchAll(/<small>Coming soon<\/small>/g)].length,0);
  for(const [,view] of provinces)if(view)assert.ok(view.length===6&&view.every(Number.isFinite));
  for(const [,file] of html.matchAll(/(?:src|href)="((?!https:)[^"]+)"/g))assert.ok(existsSync(new URL(file,root)),file);
  for(const [tag] of html.matchAll(/<img[^>]+>/g))assert.match(tag,/loading="lazy"/);
  // The map itself has no credit line, so the popup must name every source.
  for(const source of ['openstreetmap.org/copyright','overturemaps.org','openfreemap.org','geoboundaries.org'])assert.ok(html.includes(source),source);
  const {mapStats}=await import('./build-about.mjs');
  const stats=mapStats(root);
  assert.deepEqual([...html.matchAll(/data-count="(\d+)"/g)].map(m=>Number(m[1])),Object.values(stats));
  assert.ok(stats.buildings>40_000_000&&stats.dining>70_000&&stats.fuel>4_000);
  assert.doesNotMatch(html,/about:provinces|data-stat=/);
});

test('nothing stands between the visitor and the map',()=>{
  const html=read('index.html');
  assert.doesNotMatch(html,/baseMap|petaAwal|loadBar|id="loader"/);
  assert.match(html,/<div id="stage" role="status"/);
});

test('an embedded page stays transparent until the first picture',()=>{
  const html=read('index.html');
  assert.match(html,/if\(self!==top\)document\.documentElement\.dataset\.blank=''/);
  // The first meadow is already available before any subresource arrives.
  const meadow=html.match(/body\[data-start\]\{background:[^}]*url\("data:image\/webp;base64,([^"]+)"\)/);
  assert.ok(meadow);
  assert.deepEqual(Buffer.from(meadow[1],'base64'),readFileSync(new URL('src/meadow.webp',root)));
  assert.match(html,/html\[data-blank\],html\[data-blank\] body\{background:none\}/);
  assert.match(read('src/main.js'),/drawScene\(now,active,height\);\r?\n  delete document\.documentElement\.dataset\.blank;/);
});

test('search, social previews and the installed app share the same identity',()=>{
  const html=read('index.html'),manifest=JSON.parse(read('assets/icons/site.webmanifest'));
  const [site,app]=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  const title=html.match(/<title>(.*?)<\/title>/)[1];
  assert.match(title,/INDOMAP.*3D.*Indonesia/);
  assert.equal(manifest.name,title);
  assert.equal(app.name,title);
  assert.equal(app.description,manifest.description);
  assert.equal(site.description,manifest.description);
  for(const tag of ['og:title','twitter:title','description','og:description','twitter:description']){
    const text=tag.endsWith('title')?title:manifest.description;
    assert.ok(html.includes('"'+tag+'" content="'+text+'"'),tag);
  }
});
