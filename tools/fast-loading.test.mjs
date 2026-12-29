import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import * as THREE from 'three';
import { within } from '../src/within.js';
import { aside, joined } from '../src/aside.js';
import { surfaceBytes } from '../src/surface-map.js';
import { masonryBytes } from '../src/materials/architecture.js';
import { createFleet, createRailFleet, holdFleets, releaseFleets } from '../src/models/fleet.js';

const inside=(r,x,y)=>{let c=false;for(let i=0,j=r.length/2-1;i<r.length/2;j=i++){const xi=r[i*2],yi=r[i*2+1],xj=r[j*2],yj=r[j*2+1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c;}return c;};

test('the quick point test agrees with counting every edge',()=>{
  let seed=7;
  const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  for(const n of [3,4,40,900]){
    const ring=Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,r=60+rnd()*40;return [Math.round(Math.cos(a)*r),Math.round(Math.sin(a)*r)];}).flat(),quick=within(ring);
    for(let k=0;k<3000;k++){const x=rnd()*220-110,y=k%3?rnd()*220-110:Math.round(rnd()*220-110);assert.equal(quick(x,y),inside(ring,x,y));}
  }
});

test('work for the worker stands on its own',async()=>{
  // The worker only gets the source text.
  const alone=f=>new Function('return ('+f+')')();
  const args=[0,0,6,20,20,joined([[0,30,110,30]]),[9],joined([]),Float64Array.of(60,90,1),joined([[20,60,50,60,50,90,20,90]])];
  const [bytes]=await aside(surfaceBytes,...args);
  assert.deepEqual(alone(surfaceBytes)(...args)[0],bytes);
  const at=(x,y,c)=>bytes[(Math.floor(y/6)*20+Math.floor(x/6))*4+c];
  assert(at(60,30,0)>150&&at(60,100,0)===0);
  assert(at(35,75,1)>120&&at(60,90,2)>10);
  assert.deepEqual(alone(masonryBytes)().map(b=>b.length),[512*512*4,256*256*4]);
});

test('cars and trains that were held back come with the release',async()=>{
  const world=new THREE.Group(),v={type:'car',color:new THREE.Color(),i:0},m=new THREE.Matrix4();
  holdFleets();
  const fleet=createFleet(world),coach=createRailFleet(world),train=coach(0,0,8);
  assert.equal(fleet.draw(v,m),false);
  assert.equal(train.geometry.attributes.position,undefined);
  await releaseFleets(async()=>{});
  assert.equal(fleet.draw(v,m),true);
  assert(train.geometry.attributes.position.count>0);
  assert(createFleet(world).names.length>20);
});

test('the page asks early for everything the first picture needs',()=>{
  const page=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const later=page.match(/for\(const path of (\[[^\]]+\])/)[1];
  const links=[...[...page.matchAll(/rel="(?:modulepreload|preload)" href="\.\/([^"?]+)/g)].map(m=>m[1]),...JSON.parse(later.replaceAll("'",'"')).map(p=>p.split('?')[0])];
  assert(links.length>20);
  for(const path of links)assert(existsSync(new URL('../'+path,import.meta.url)),path);
  assert(links.filter(p=>p.startsWith('assets/modules/')).length>5);
  const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');
  for(const [,path] of app.matchAll(/from\s*"\.\/(assets\/modules\/[^"]+)"/g))assert(links.includes(path),path);
  assert.equal(new Set(links).size,links.length);
});
