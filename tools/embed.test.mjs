import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { decodeOptions, kept, news } from '../src/embed.js';
import { decodeView } from '../src/share.js';
import { monasView } from '../src/jakpus.js';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const home='https://peta.example/sub/';

// Just enough of a browser for one element.
function page(){
  const heard=new Set(),events=[],warnings=[],moves=[];
  class Node{
    style={};children=[];
    append(...list){this.children.push(...list);}
    remove(){}
  }
  class HTMLElement extends Node{
    attributes={};isConnected=false;
    attachShadow(){return this.shadowRoot=new Node();}
    getAttribute(name){return this.attributes[name]??null;}
    setAttribute(name,value){this.attributes[name]=String(value);this.attributeChangedCallback?.(name);}
    removeAttribute(name){if(name in this.attributes){delete this.attributes[name];this.attributeChangedCallback?.(name);}}
    dispatchEvent(event){events.push(event.type);}
  }
  let made;
  const window={},context={window,navigator:{},HTMLElement,URL,URLSearchParams,queueMicrotask,
    console:{warn:text=>warnings.push(text)},
    CustomEvent:class{constructor(type){this.type=type;}},
    addEventListener:(_,f)=>heard.add(f),removeEventListener:(_,f)=>heard.delete(f),
    customElements:{get:()=>made,define:(_,type)=>{made=type;}},
    document:{currentScript:{src:home+'embed.js'},createElement:()=>Object.assign(new Node(),{contentWindow:{location:{replace:url=>moves.push(url)}}})}};
  runInNewContext(read('embed.js'),context);
  const say=(data,source,origin=new URL(home).origin)=>{for(const f of [...heard])f({data,source,origin});};
  return {Indomap:window.Indomap,Map:made,heard,events,warnings,moves,say};
}
const settle=()=>new Promise(done=>setTimeout(done));
const hashOf=url=>new URL(url).hash;

test('the map reads what the element writes',()=>{
  const {Indomap}=page(),hash=options=>hashOf(Indomap.address(options));
  const all=hash({place:'-6.195,106.823',time:'20:30',weather:'rain',lang:'en-GB',ui:'labels, panel'});
  assert.deepEqual(decodeOptions(all),{minutes:1230,weather:'rain',language:'en',hide:['map','tools']});
  assert.equal(decodeView(hash({place:'-10.174,123.608,3200'})).height,3200);
  const view=decodeView(all);
  assert.deepEqual([view.height,view.bearing,view.elevation],[monasView.height,monasView.bearing,monasView.elevation]);
  assert.deepEqual(decodeOptions(hash({})),{hide:[]});
  assert.equal(decodeOptions(hash({ui:'none'})).hide.length,4);
  const shared='https://indomap.github.io/#view=-6.2,106.8,0,500,10,40&time=0915&weather=smog';
  assert.equal(decodeView(hash({view:shared})).height,500);
  assert.deepEqual(decodeOptions(hash({view:shared,time:'1000'})),{minutes:600,weather:'smog',hide:[]});
});

test('values that make no sense are left out on both sides',()=>{
  const {Indomap}=page();
  for(const wrong of [{place:'0,0'},{place:'-6.2'},{place:'a,b'},{place:'-6.2,106.8,500,0,2'},{view:'https://x.example/'},{time:'2560'},{time:'9:00'},{weather:'snow'},{lang:'fr'},{ui:'knobs'}])
    assert.equal(hashOf(Indomap.address(wrong)),'#ui=all',JSON.stringify(wrong));
  assert.deepEqual(decodeOptions('#ui=knobs&language=fr&time=9999&weather=snow'),{});
});

test('an update only touches what is new, and a reload keeps the settings',()=>{
  const hash='#view=-6.2,106.8,0,500,10,40&time=0915&language=en&ui=none&changed=ui&n=3';
  assert.deepEqual(news(hash),{hide:['panel','map','labels','tools'],view:false});
  assert.equal(news('#view=-6.2,106.8,0,500,10,40&time=0915').view,true);
  assert.equal(kept(hash),'&ui=none&language=en');
});

test('the element listens to its own frame alone and never reloads it',async()=>{
  const {Map,heard,events,moves,say,warnings}=page(),map=new Map();
  map.setAttribute('time','0741');
  map.isConnected=true;map.connectedCallback();await settle();
  const frame=map.shadowRoot.children.find(node=>node.src);
  assert.equal(frame.src,home+'#time=0741&ui=all');
  say({indomap:'ready'},{});
  say({indomap:'ready'},frame.contentWindow,'https://jahat.example');
  assert.deepEqual(events,[]);
  // Changes before the map is ready wait for it.
  map.setAttribute('ui','none');await settle();
  assert.equal(moves.length,0);
  say({indomap:'ready'},frame.contentWindow);
  assert.deepEqual(events,['ready']);
  assert.deepEqual(news(hashOf(moves[0])),{hide:['panel','map','labels','tools'],view:false});
  map.goTo('-6.195,106.823');await settle();
  map.goTo('-6.195,106.823');await settle();
  assert.equal(moves.length,3);
  assert.notEqual(moves[1],moves[2]);
  assert(news(hashOf(moves[2])).view);
  assert.throws(()=>map.goTo('Bali'),{name:'RangeError'});
  map.setAttribute('weather','snow');await settle();
  assert.equal(moves.length,3);
  assert.match(warnings[0],/weather="snow"/);
  map.setAttribute('interactive','false');
  assert.equal(frame.inert,true);
  assert.match(map.shadowRoot.children.at(-1).innerHTML,/openstreetmap\.org\/copyright/);
  map.isConnected=false;map.disconnectedCallback();
  assert.equal(heard.size,0);
});

test('the site publishes embed.js and the page answers the element',()=>{
  assert.match(read('.github/workflows/pages.yml'),/cp index\.html[^\n]* embed\.js /);
  assert.match(read('tools/regions.mjs'),/'embed\.js'/);
  const html=read('index.html');
  for(const state of ['ready','error'])assert(html.includes(`parent.postMessage({indomap: '${state}'}`));
  for(const part of ['panel','map','labels','tools'])assert(html.includes(`body[data-hide~=${part}]`));
  // The sources of the map data stay within reach.
  assert.doesNotMatch(html,/data-hide[^{]*#attr/);
});
