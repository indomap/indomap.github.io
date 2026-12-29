import { hipped } from '../../src/models/area/bogor.js';
import { drum,oval,gate,tile,ivory,stone } from './architecture.js';
const glass=0x397485,white=0xf6f6f0,steel=0xa9b5b5;
function plane(k,x,z){
  k.shape(oval,white,x,5,z,5,5,41);
  for(const s of [-1,1]){
    k.box(steel,x+s*9,4,z+2,19,.8,4,-s*.33);
    k.shape(oval,glass,x+s*7,3,z-1,2.6,2.6,5);
    k.box(white,x+s*4,6,z+16,9,.6,2,-s*.35);
  }
  k.box(0x197ba1,x,8,z+17,.8,7,5);
  k.box(glass,x,5.8,z-19,3,.7,1.5);
}
export function airport(k){
  // 09/27, south of the international and domestic concourses.
  k.box(0x77786e,130,.24,485,2980,.48,65);
  k.box(0x44474b,130,.55,485,2920,.16,45);
  for(let i=-35;i<=35;i++)k.box(white,130+i*40,.69,485,21,.09,1.2);
  for(const s of [-1,1]){
    for(let i=-5;i<=5;i++)k.box(white,130+s*1420,.69,485+i*3.4,32,.1,1.8);
    k.box(white,130,.65,485+s*21,2920,.1,.55);
  }
  k.box(0xa4a6a3,0,.31,113,945,.62,196);
  k.box(0x666769,0,.25,305,1800,.5,32);
  for(const x of [-770,-310,180,780])k.box(0x666769,x,.25,390,30,.5,184);
  for(const [x,w,h] of [[-190,425,21],[230,310,15]]){
    k.box(glass,x,h/2,0,w,h,92);
    for(let i=-3;i<=3;i++){
      const u=x+i*w/7;
      hipped(k,u,0,w/7,93,h,10,i%2?0xc17751:tile,{over:1});
      k.box(white,u,7,61,9,5,32);
      k.box(steel,u+7,6,82,22,4,7,-.55);
      if(i%2===0)plane(k,u+16,109);
    }
    for(let i=-15;i<=15;i++)k.box(ivory,x+i*w/31,h/2,-46.5,1.6,h,2);
  }
  k.shape(drum,ivory,37,19,-19,10,38,10);
  k.shape(drum,glass,37,40,-19,21,7,21);
  k.shape(drum,white,37,44,-19,23,1,23);
  k.box(steel,37,50,-19,.6,12,.6);
  gate(k,-125,-68,22,12);
  k.text('I GUSTI NGURAH RAI',-190,16,47,66);
}
function boat(k,x,z,size){
  k.shape(oval,0x164873,x,1.1,z,12*size,6*size,46*size);
  k.box(white,x,4*size,z,10*size,4*size,30*size);
  k.box(glass,x,6*size,z,10.2*size,1.2*size,29*size);
  k.box(white,x,7*size,z,10*size,1.1*size,30*size);
  k.box(0xe5712c,x,9*size,z-7*size,3*size,4*size,4*size);
}
export function port(type){
  return k=>{
    const cruise=type==='cruise',fast=type==='fast',w=cruise?102:fast?46:62;
    k.box(0xa7a6a0,0,.42,-9,w+14,.84,37);
    k.box(glass,0,4,-11,w,8,19);
    for(const i of [-1,0,1])hipped(k,i*w/3,-11,w/3,20,8,fast?7:4,fast?0xd3c9ac:tile);
    for(let x=-w/2;x<=w/2;x+=5)k.box(ivory,x,4,-1,1,8,1);
    for(const s of [-1,1]){
      const x=s*(w/2-6);
      k.box(stone,x,.5,22,6,1,34);
      for(let j=0;j<6;j++)k.box(0xe3a440,x,1.26,8+j*5,5,.54,.55);
      if(fast||cruise)boat(k,x-s*10,cruise?53:26,fast?.48:1.15);
    }
    if(!fast&&!cruise)gate(k,0,5,12,6);
    if(cruise)for(const x of [-48,48]){
      k.box(0xe5a344,x,14,-15,2,28,2);
      k.beam(0xe5a344,[x,19,-15],[x,32,14],.9);
      k.box(stone,x,24,14,.2,16,.2);
    }
  };
}
