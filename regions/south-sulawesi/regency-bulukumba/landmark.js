import * as S from '../../sulawesi-architecture.js';
import { palm,boat } from '../../island-kit.js';
import { cone } from '../../province-kit.js';
export const sites=[
  {id:'slTanjungBira',name:'Tanjung Bira',lon:120.4539,lat:-5.61213,h:15,zoom:740,bearing:223,pitch:30,
    pad:240,outline:[[-12,-12,12,-12,12,12,-12,12]],draw:k=>{
      for(let i=0;i<25;i++){
        const x=i*16-194,z=18+.65*x+7*Math.cos(i*.8);
        palm(k,x,z-49,10+i%5);
        if(i%2)k.building(x,z-69,12,9,5,0xf0e3cf,0x92523b);
        if(i%3===0)boat(k,x,z+75,i*.8,i%2?0x1a8da9:0xc74432);
        k.box(0x785337,x,1.5,z-18,.15,3,.15);
        k.shape(cone,i%2?0xf2e6cf:0x338eab,x,3,z-18,5,1.5,5);
      }
    }},
  S.site("pinisiBulukumba","Tugu Pinisi Bulukumba",120.192923,-5.559234,-0.14,32,32,22,52,k=>{
    S.circle(k,S.slate,.7,23,1.4);
    S.circle(k,S.white,3,7,4);
    k.box(S.wood,0,6,0,17,3,5);
    for(const s of S.sides){
      k.beam(S.wood,[s*7,6,0],[s*11,9,0],1.4);
      const x=4*s,top=20+s;
      k.beam(S.teak,[x,7,0],[x,top,0],.22);
      S.skin(k,S.white,(u,v)=>[x+3.6*u*(1-v)/2,9+(top-9)*(v+1)/2,1-u*u],4,1);
      S.skin(k,S.cream,(u,v)=>[x+s*(u+1)*3.6*(1-v)/2,9+(top-9)*(v+1)/2,-.3],1,1);
    }
  },22)
];
