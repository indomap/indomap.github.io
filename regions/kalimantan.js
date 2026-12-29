import * as THREE from 'three';
import { footprints } from '../src/models/district-plans.js';

// Site outlines are in local metres. Keep the road around each precinct clear.
export function province(group,sites){
  const plans={};
  const rows=sites.map(({id,name,lon,lat,angle=0,h,zoom,pitch=32,bearing,outline,draw,kind='culture',alias})=>{
    const x=(lon-106.83514670871315)*110672.82753326274,z=(-6.181184035345233-lat)*110540;
    const w=Math.max(...outline[0].filter((_,i)=>!(i%2)).map(Math.abs))*2;
    const d=Math.max(...outline[0].filter((_,i)=>i%2).map(Math.abs))*2;
    plans[id]=[x,z,angle,w,d,h,outline];
    return {id,name,group,h,kind,alias,draw,view:{zoom,pitch,bearing:bearing??angle*180/Math.PI+20,scaled:false}};
  });
  Object.assign(footprints,plans);
  return {plans,rows};
}

export const gold=0xf4bd4f,white=0xf7ead0,wood=0x77442d,slate=0x354054,red=0xad4130,green=0x167d69;
export const drum=new THREE.CylinderGeometry(.5,.5,1,32);
export const cone=new THREE.ConeGeometry(.5,1,12);
export const globe=new THREE.SphereGeometry(.5,14,10);
export const roof=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(Math.PI/4);
const dome=new THREE.SphereGeometry(.5,32,12,0,Math.PI*2,0,Math.PI/2);
const distantDrum=new THREE.CylinderGeometry(.5,.5,1,12);
const distantDome=new THREE.SphereGeometry(.5,12,5,0,Math.PI*2,0,Math.PI/2);

export function circle(k,color,y,width,height,x=0,z=0){
  k.shape(k.detail?drum:distantDrum,color,x,y,z,width,height,width);
}
export function poles(k,x,z,h){
  k.beam(white,[x,0,z],[x,h,z],.14);
  k.box(red,x+1.6,h-.5,z,3.2,1,.1);
  k.box(0xffffff,x+1.6,h-1.5,z,3.2,1,.1);
}

export function minaret(k,x,z,h,color,diameter){
  const part=(y,w,t,c)=>circle(k,c,h*y,diameter*w,h*t,x,z);
  part(.39,.68,.78,white);
  part(.095,1,.19,color);
  for(const y of [.43,.67,.79]){
    part(y,1,.028,gold);
    part(y+.02,.86,.016,slate);
  }
  part(.84,.55,.10,white);
  k.shape(cone,color,x,h*.935,z,diameter*.85,h*.13,diameter*.85);
  if(k.detail)for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    k.box(slate,x+Math.sin(a)*diameter*.34,h*.32,z+Math.cos(a)*diameter*.34,diameter*.15,h*.18,.15,a);
  }
}

export function cupola(k,x,z,y,d,h,c){
  circle(k,white,y+d*.065,d,d*.13,x,z);
  const base=y+d*.13;
  circle(k,gold,base,d*1.05,.55,x,z);
  k.shape(k.detail?dome:distantDome,c,x,base,z,d,2*h,d);
  k.shape(cone,gold,x,base+h+1,z,1.3,3.5,1.3);
  if(k.detail)for(let i=0;i<24;i++){
    const a=i*Math.PI/12;
    k.box(slate,x+Math.sin(a)*d*.5,y+d*.065,z+Math.cos(a)*d*.5,d*.054,d*.085,.15,a);
  }
}

export function arcade(k,w,d,h,c){
  k.box(white,0,.7,0,w+4,1.4,d+4);
  k.box(0x395763,0,h/2,0,w-2,h,d-2);
  k.box(c,0,h,0,w+2,1.5,d+2);
  for(const s of [-1,1]){
    for(let i=-5;i<=5;i++){
      const x=i*w/10;
      k.box(white,x,h/2,s*d/2,1.6,h,2);
      if(i<5)k.shape(drum,white,x+w/20,h*.79,s*d/2,1.8,h*.4,1.8);
      k.box(white,s*w/2,h/2,i*d/10,2,h,1.6);
    }
    k.box(gold,0,h-1.4,s*d/2,w,.6,2);
  }
  for(let i=0;i<6;i++)k.box(white,0,.12*(i+1),d/2+5-i*.7,w*.34,.24*(i+1),.8);
}

// Longhouses and their covered verandas stand on rows of timber piles.
export function longhouse(k,w,d,color){
  k.box(wood,0,2.8,0,w,.55,d);
  k.box(0xb47342,0,5.9,-1,w-1,5.7,d-3);
  const n=Math.floor(w/5);
  for(let i=0;i<=n;i++){
    const x=(i/n-.5)*(w-1);
    for(const s of [-1,1])k.box(wood,x,4.6,s*(d/2-.4),.55,9,.55);
    k.box(i===Math.round(n/2)?wood:slate,x,6,d/2-2.45,2.3,3,.25);
    if(k.detail)for(const s of [-1,1])k.beam(gold,[x,8.5,d/2],[x+s*1.9,7.6,d/2],.12);
  }
  for(const s of [-1,1]){
    k.box(gold,0,8.9,s*d/2,w,.4,.4);
    k.beam(color,[0,14,0],[s*(w/2+2),15,0],.43);
  }
  k.shape(roof,color,0,11.5,0,w+4,6,d+4);
  for(let i=0;i<10;i++)k.box(wood,0,.15*(i+1),d/2+5-i*.5,4,.3*(i+1),.58);
}
