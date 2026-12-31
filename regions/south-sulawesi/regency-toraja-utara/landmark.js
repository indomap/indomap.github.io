import * as S from '../../sulawesi-architecture.js';
import { wood, white, red, gold } from '../../province-kit.js';

export const sites=[
  {id:'tongkonanKalimbuang',name:'Tongkonan Kalimbuang',lon:119.880938,lat:-2.941285,h:17,zoom:51,pitch:33,
    outline:[[-6,-13,6,-13,6,13,-6,13]],draw:k=>{
      for(let i=-2;i<=2;i++)for(const s of [-1,1])k.box(wood,s*3,2,i*2,.5,4,.5);
      k.box(wood,0,5,0,7,4,11);
      for(const s of [-1,1]){
        k.box(wood,0,6.2,s*8,.52,12.4,.52);
        for(let i=-3;i<=3;i++)k.box(i%2?gold:red,i*.87,5.1,s*5.55,.68,2,.23);
        for(let i=0;i<7;i++)k.beam(white,[0,4+i,8.3],[s*.95,4.5+i,8.3],.11);
      }
      for(let i=-11;i<=11;i++){
        const y=10+5*(i/11)**2;
        for(const s of [-1,1]){
          k.beam(red,[0,y,i],[s*4.2,y-3,i],.53);
          if(k.detail)k.beam(wood,[0,y+.27,i],[s*4.2,y-2.73,i],.33);
        }
      }
    }},
  S.site("keteKesu","Ke’te Kesu’",119.910263,-2.996644,0.07,91,65,17,110,k=>{
    for(let j=-3;j<=3;j++)k.tree(j*12,-27,9+j%3);
    for(let i=0;i<6;i++){
      const x=(i-2.5)*11.4;
      for(let j=0;j<(k.detail?7:4);j++){
        const y=3+j*.68;
        k.box(j%2?S.red:S.gold,x,y,-6.8,5.6,.23,.24);
        for(const s of S.sides)k.beam(S.cream,[x,y,-6.5],[x+s*1.3,y+.46,-6.28],.21);
      }
    }
    k.box(0xb6a17a,0,.08,0,74,.16,17);
    for(let i=0;i<6;i++)S.tongkonan(k,(i-2.5)*11.4,-14,1,[0x694936,0x503d2f,0x76523a][i%3]);
    for(let i=0;i<12;i++)S.tongkonan(k,(i-5.5)*5.8,12,.56,i%2?0x624735:0x544435);
  },43)
];
