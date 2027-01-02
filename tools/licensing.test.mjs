import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';

const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8').replaceAll('\r\n','\n');

test('both languages link to published licences with local notices',()=>{
  const page=read('licensing.html');
  for(const lang of ['id','en']){
    assert.ok(read('index.html').includes('href="licensing.html'+(lang==='en'?'#en':'')+'"'));
    assert.ok(page.includes('<section id="'+lang+'"'));
  }
  for(const [,href] of page.matchAll(/href="([^"]+)"/g)){
    if(!href.startsWith('https:'))assert.ok(existsSync(new URL(href,new URL('licensing.html',root))),href);
  }
  assert.equal(read('assets/MIT.txt'),read('LICENSE'));
  assert.equal(read('assets/three-LICENSE.txt'),read('node_modules/three/LICENSE'));
  assert.equal(read('assets/leaflet/LICENSE.txt'),read('node_modules/leaflet/LICENSE'));
  assert.match(read('THIRD_PARTY_NOTICES.txt'),/0xNihilist/);
});

test('licensing guides distinguish original works, software and OSM data',()=>{
  for(const file of ['README.md','LICENSING.md','LICENSE-ASSETS.md','licensing.html']){
    for(const term of ['MIT','CC BY-SA 4.0','OpenStreetMap'])assert.ok(read(file).includes(term),file+' '+term);
  }
});
