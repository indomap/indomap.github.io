import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { mapStats } from './build-about.mjs';
import { createAbout, provinces, showUpdates } from '../src/about.js';

test('About counts detailed buildings, small houses and facilities without overview duplication',()=>{
  const dir=mkdtempSync(join(tmpdir(),'about-'));
  try{
    for(const folder of ['data','src','regions/example/map/small-houses'])mkdirSync(join(dir,folder),{recursive:true});
    const packed=(file,value,header=false)=>{
      let body=Buffer.from(JSON.stringify(value));
      if(header){const size=Buffer.alloc(4);size.writeUInt32LE(body.length);body=Buffer.concat([size,body]);}
      writeFileSync(join(dir,file),gzipSync(body));
    };
    packed('data/dining.bin.gz',[[],[]]);
    packed('data/fuel.bin.gz',[[]]);
    packed('data/metro.bin.gz',{tiles:[{id:'one',count:10}]},true);
    packed('data/java.bin.gz',{tiles:[{id:'one',count:10}]},true);
    packed('data/city-example.bin.gz',{tiles:{one:[0,0,Array(14).fill(0),[],[],Array(18).fill(0)]}});
    packed('regions/example/map/small-houses/example.bin.gz',{tiles:{one:4}},true);
    writeFileSync(join(dir,'src/map-files.json'),JSON.stringify({'regions/example/map/small-houses/':'example'}));
    assert.deepEqual(mapStats(pathToFileURL(dir+'/')),{buildings:14,dining:5,fuel:3});
    packed('data/metro-other.bin.gz',{tiles:[{id:'one',count:10}]},true);
    assert.throws(()=>mapStats(pathToFileURL(dir+'/')),/Duplicate map tile/);
  }finally{rmSync(dir,{recursive:true,force:true});}
});

test('About opens mapped provinces, ignores unavailable ones and formats both languages',t=>{
  const handlers={},events={},number={dataset:{count:'43669930'}},nodes={};
  let closed=0,opened=0,view;
  const element=()=>({children:[],append(el){this.children.push(el);},replaceChildren(){this.children=[];}});
  const div=element(),summary={},updates={querySelector:tag=>tag==='summary'?summary:div};
  const box={querySelector:()=>updates,querySelectorAll:()=>[number],addEventListener:(type,fn)=>{handlers[type]=fn;},close:()=>closed++,showModal:()=>opened++};
  const document={createElement:element,documentElement:{lang:'id'},getElementById:id=>id==='about'?box:(nodes[id]??={}),addEventListener:(type,fn)=>{events[type]=fn;}};
  const previous=globalThis.document;
  globalThis.document=document;
  t.after(()=>{if(previous===undefined)delete globalThis.document;else globalThis.document=previous;});
  createAbout({onOpen(){},go:v=>{view=v;},guide(){}});
  assert.equal(summary.textContent,'Pembaruan peta');
  showUpdates(updates,[],false);
  assert.match(div.children[0].textContent,/Belum ada/);
  const row={sequence:5017,time:'2026-12-31T21:24:20Z',cities:['Tanimbar'],run:'42',tiles:2,buildings:3};
  showUpdates(updates,Array(20).fill(row),false);
  assert.equal(div.children.length,15);
  const [title,stats,city,report]=div.children[0].children;
  assert.match(title.textContent,/2027 · OSM #5017/);
  assert.equal(stats.textContent,'Bangunan 3 · Petak 2');
  assert.equal(city.textContent,'Tanimbar');
  assert.match(report.href,/actions\/runs\/42$/);
  showUpdates(updates,[{...row,rollback:true}],true);
  assert.match(div.children[0].children[0].textContent,/Rollback/);
  nodes.aboutOpen.onclick();
  assert.equal(opened,1);
  assert.equal(number.textContent,'43.669.930');
  document.documentElement.lang='en';events.languagechange();
  assert.equal(summary.textContent,'Map updates');
  assert.equal(number.textContent,'43,669,930');
  for(let i=0;i<38;i++){
    handlers.click({target:{closest:()=>({dataset:{province:String(i)}})}});
    assert.deepEqual(view,provinces[i][1]);
  }
  assert.equal(closed,38);
  handlers.click({target:{closest:()=>({dataset:{province:'38'}})}});
  handlers.click({target:{closest:()=>null}});
  assert.equal(closed,38);
  box.closest=()=>null;handlers.click({target:box});
  assert.equal(closed,39);
});
