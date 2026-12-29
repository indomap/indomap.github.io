import * as THREE from 'three';
import { hipped } from '../../src/models/area/bogor.js';

// Local coordinates in metres. Pavilion roofs, split gates and meru are
// shared across the island, with the precinct layout defined at each site.
export const stone=0x504944,brick=0xac5035,gold=0xe5ae46,thatch=0x342e2a,
  tile=0xbc5938,ivory=0xf7e3bf,water=0x4daca9,grass=0x799550;
export const drum=new THREE.CylinderGeometry(.5,.5,1,16);
export const oval=new THREE.SphereGeometry(.5,12,8);
const cap=new THREE.CylinderGeometry(.30,.5,1,4,1,false,Math.PI/4);
export function terrace(k,x,z,w,d,h=1,c=stone){
  k.box(c,x,h/2,z,w,h,d);
  k.box(ivory,x,h,z,w+.3,.18,d+.3);
}
export function bale(k,x,z,w,d,y=0,c=tile){
  k.box(stone,x,y+.48,z,w,.96,d);
  const h=Math.min(6,2.7+w*.098);
  for(const side of [-1,1])for(let i=-1;i<=1;i++)
    k.box(0x733920,x+i*(w/2-.65),y+1+h/2,z+side*(d/2-.65),.44,h,.44);
  hipped(k,x,z,w,d,y+1+h,Math.min(w,d)*.43,c,{eave:gold});
  k.box(thatch,x,y+1+h+Math.min(w,d)*.43,z,Math.abs(w-d)+.6,.38,.44);
}
export function meru(k,x,z,n,y=0){
  k.box(stone,x,y+1,z,5,2,5);
  k.box(brick,x,y+3,z,3.8,2,3.8);
  for(let i=0;i<n;i++){
    const w=2.3+(n-i)*.56,b=y+4+i*1.85;
    k.box(gold,x,b,z,w*.63,.5,w*.63);
    k.shape(cap,thatch,x,b+1,z,w*1.42,1.75,w*1.42);
  }
  k.shape(drum,gold,x,y+4.8+n*1.85,z,.45,1.6,.45);
}
export function gate(k,x,z,h=10,gap=3,c=brick){
  for(const s of [-1,1])for(let j=0;j<8;j++){
    const w=h*(.32-j*.033),u=x+s*(gap+w)/2;
    k.box(c,u,h*(j+.5)/8,z,w,h/8,w*.7+1);
    k.box(stone,u,h*j/8+.08,z,w+.32,.22,w*.7+1.4);
    if(k.detail)k.box(gold,u,h*(j+.5)/8,z+w*.35+.55,.24,.34,.12);
  }
}
export function court(k,w,d,c=grass){
  k.box(c,0,.16,0,w,.31,d);
  for(const s of [-1,1]){
    k.box(brick,s*w/2,1,0,.55,2,d);
    k.box(thatch,s*w/2,2,0,.9,.34,d);
    k.box(brick,s*(w/4+1),1,d/2,w/2-2,2,.6);
    k.tree(s*(w/2-4),d/2-5,8);
  }
  k.box(ivory,0,.35,0,3,.14,d);
  gate(k,0,d/2,10);
}
export function temple(w,d,tiers,side=3){
  return k=>{
    court(k,w,d);
    meru(k,0,-d*.29,tiers);
    for(const s of [-1,1]){
      meru(k,s*w*.31,-d*.22,side);
      bale(k,s*w*.29,d*.14,w*.24,d*.17,.2,thatch);
    }
  };
}
export function palace(w,d,pond=false){
  return k=>{
    court(k,w,d,0xd5bf98);
    bale(k,0,-d*.28,w*.46,d*.25);
    for(const s of [-1,1]){
      bale(k,s*w*.34,0,w*.22,d*.16);
      if(pond)k.box(water,s*w*.23,.42,d*.25,w*.36,.2,d*.23);
      else k.tree(s*w*.23,d*.27,10);
    }
    gate(k,0,-d*.07,8,3,stone);
  };
}
export function shrine(k,x,z,h){
  for(let i=0;i<7;i++){
    const w=h*(.44-i*.055);
    k.box(i%2?0x716256:stone,x,h*(i+.5)/7,z,w,h/7,w);
    k.box(0x302e2b,x,h*i/7+.1,z,w+.65,.25,w+.65);
  }
}
export function museum(k){
  court(k,50,38);
  for(const x of [-15,0,15]){
    k.box(ivory,x,3,-6,13,6,16);
    hipped(k,x,-6,13,16,6,5,tile);
    for(let i=-2;i<=2;i++)k.box(0x354852,x+i*2.5,3,2.1,1.5,3,.2);
  }
  bale(k,0,6,10,6);
}
export function grotto(k){
  k.shape(oval,0x726e59,0,1,-4,30,15,14);
  k.shape(oval,0x20231e,0,2,2,5,7,2);
  for(const s of [-1,1]){
    k.shape(oval,stone,s*3,5,1,4,3,3);
    k.shape(oval,ivory,s*2.8,5,2.5,1.4,1,.5);
    k.tree(s*12,-3,10);
  }
  for(let i=-3;i<=3;i++)k.box(stone,i*.8,5.7,2.7,.7,1.1,.7);
}
export function waterGarden(k){
  k.box(0xcbb48f,0,.23,0,64,.46,50);
  for(const s of [-1,1]){
    k.box(water,15*s,.52,0,27,.2,44);
    for(let i=-4;i<=4;i++)k.shape(drum,ivory,15*s+Math.sin(i)*5,.68,i*4,2,.4,2);
    bale(k,25*s,-17,8,7,.6,thatch);
  }
  for(let i=0;i<10;i++)k.shape(drum,stone,0,1+i*1.1,0,7-i*.55,.5,7-i*.55);
  k.shape(drum,stone,0,6,0,1.5,12,1.5);
}
