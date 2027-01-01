import * as S from '../../sulawesi-architecture.js';
import { BoxGeometry } from 'three';
const canopy=new BoxGeometry(64,.18,Math.hypot(5,2)).rotateX(Math.atan2(2,5));
export const sites=[
  S.site('sombaOpu','Benteng Somba Opu',119.401937,-5.19382,-.28,88,38,12,124,k=>{
    // Uneven courses of exposed brick beneath the long protective canopy.
    for(let i=-10;i<=10;i++){
      const h=1.9+.7*Math.cos(i*1.6);
      k.box(0x99432c,i*4,h/2,0,4,h,4);
      if(k.detail)for(let j=0;j<4;j++)k.box(j%2?0xbb6341:0xa84e34,i*4+j-1.5,h,0,.97,.2+.13*Math.sin(i+j),3.9);
    }
    for(const s of S.sides){
      k.box(0x98482f,s*40,1,8,4,2,16);
      for(let i=-5;i<=5;i++)k.box(S.slate,i*6,2.4,s*4,.27,4.8,.27);
      k.box(S.wood,0,4.6,s*4,61,.4,.38);
    }
    for(const s of S.sides){
      k.shape(canopy,0x727f82,0,5.7,s*2.5,1,1,1,s<0?Math.PI:0);
      if(k.detail)for(let i=-5;i<=5;i++)k.beam(S.wood,[i*6,4.5,s*4],[i*6,6.55,0],.13);
    }
    k.box(S.slate,0,6.7,0,64,.25,.36);
    for(let i=-3;i<=3;i++)k.tree(i*10,-12+2*Math.cos(i),8+i%3);
  },41),
  S.site('barugaSomba','Taman Budaya Somba Opu · Baruga',119.405337,-5.191418,1.51,66,58,24,108,k=>{
    function veranda(x,z,w,d,h,base){
      S.hall(k,x,z,w,d,base,h,S.teak,null,Math.round(w/4));
      k.box(S.wood,x,base,z+d/2+1,w+1,.38,3);
      for(let i=0;i<=6;i++){
        const u=x+w*(i/6-.5);
        k.box(S.wood,u,(h+base)/2,z+d/2+2,.36,h+base,.36);
        k.box(S.wood,u,base/2,z-d/2,.45,base,.45);
      }
      k.box(S.gold,x,base+1,z+d/2+2,w,.18,.2);
    }
    veranda(0,0,30,36,7,3);
    S.gable(k,0,0,10,35,41,12,0x8a5131,0x553630);
    for(const s of S.sides){
      veranda(s*23,-3,12,24,5,2);
      S.gable(k,s*23,-3,7,15,28,6,S.teak,0x754338);
      for(let i=0;i<5;i++)k.box(S.gold,0,11+i*2,s*20.25,30-i*5.5,.24,.24);
    }
    S.stairs(k,0,20,9,3,12);
  }),
  S.site("ballaLompoa","Museum Balla Lompoa",119.45278,-5.206719,-0.44,24,42,17,66,k=>{
    S.stilt(k,0,0,20,30,5,S.teak,S.wood,3);
    S.gable(k,0,0,8,23,35,8,S.wood,S.teak);
    for(let i=0;i<5;i++)k.box(S.gold,0,8+i*1.4,17.25,21-i*3.6,.15,.2);
    S.stairs(k,0,17,5,3,11);
    S.gable(k,0,19,6,7,10,3,S.teak,S.teak);
    for(const s of S.sides)k.box(S.wood,s*3,3,23,.5,6,.5);
  },26)
];
