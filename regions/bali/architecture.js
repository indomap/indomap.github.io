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
const octagon=new THREE.CylinderGeometry(.5,.5,1,8);
export function waterGarden(k){
  k.box(0xb69f80,0,.49,0,76,.98,66);
  for(const s of [-1,1]){
    k.box(0x275d56,18*s,1.04,2,32,.2,48);
    for(const t of [-1,1]){
      k.box(stone,s*18,1.15,2+t*24,33,.41,.65);
      k.box(stone,s*18+16*t,1.15,2,.65,.41,48);
    }
    bale(k,24*s,-26,9,7,1,thatch);
    for(let i=0;i<9;i++)k.tree(36*s,i*6-24,5+i%3);
    if(s<0){
      // Long garden island separating the two channels.
      k.box(stone,-20,1.2,2,7,.7,37);
      k.box(0x638238,-20,1.6,2,6,.24,36);
      for(let i=-3;i<=3;i++){
        k.tree(-20,2+i*5,4+i%2);
        for(const t of [-1,1])k.box(0x3c632e,-20+t*2.6,2,2+i*5,1,1,4.8);
      }
    }else for(let i=0;i<24;i++){
      const a=i*Math.PI/12,x=18+10*Math.sin(a)+2*Math.sin(3*a),z=2+17*Math.cos(a);
      k.shape(octagon,stone,x,1.19,z,2,.46,2);
      k.shape(octagon,ivory,x,1.45,z,2.2,.12,2.2);
      if(k.detail)k.shape(oval,i%3?0xf07929:ivory,x+1.6,1.15,z,.4,.12,.93,a);
    }
    for(let i=-2;i<=2;i++){
      const x=s*14,z=2+i*5;
      k.box(stone,x,1.16,z,1.4,1.2,1.4);
      k.shape(octagon,stone,x,2.42,z,.88,1.5,.88);
      k.shape(octagon,stone,x,3.36,z,.58,.64,.58);
    }
    for(let i=-6;i<=6;i++){
      const x=5.2*s+i*.8,y=2.28-.028*i*i;
      k.box(stone,x,y,12,.82,.44,3);
      for(const t of [-1,1])k.box(stone,x,y+.66,12+t*1.4,.82,1.3,.26);
    }
  }
  k.shape(drum,stone,0,1,-9,9,1.4,9);
  k.shape(drum,stone,0,7,-9,1,12,1);
  for(let i=0;i<11;i++){
    const w=6-i*.46;
    k.shape(drum,stone,0,2+i,-9,w,.4,w);
    k.shape(drum,water,0,2.22+i,-9,w-.28,.06,w-.28);
  }
  k.shape(octagon,gold,0,13,-9,.6,1.4,.6);
}
