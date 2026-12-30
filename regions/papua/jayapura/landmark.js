import * as N from '../../eastern-sites.js';
import { white, slate } from '../../province-kit.js';
import { church, stone, cream } from '../../eastern-architecture.js';

export const sites=[
  {id:'youtefa',name:'Jembatan Youtefa',lon:140.7134529,lat:-2.5945849,h:69,zoom:630,pitch:24,angle:-0.26704,bearing:104,
    outline:[[-16,-241,16,-241,16,241,-16,241]],draw:k=>{
      const steel=0xd33127;
      for(const s of [-1,1])for(let i=-10;i<=10;i++){
        k.box(white,s*10,14,i*22,.18,6,.18);
        k.box(slate,s*9.2,17,i*22,1.9,.24,.32);
        k.box(steel,s*11,12,i*22,.28,.25,22);
      }
      k.box(slate,0,10,0,23,2,478);
      for(const x of [-11,0,11])k.box(white,x,11.4,0,.45,1,478);
      for(const z of [-215,0,215]){
        k.box(cream,0,4,z,27,10,10);
        k.box(stone,0,.4,z,30,2,14);
      }
      for(const origin of [-215,0]){
        const n=k.detail?32:16;
        const point=(x,i)=>[x,12+54*Math.sin(Math.PI*i/n),origin+215*i/n];
        for(let i=0;i<n;i++){
          for(const s of [-1,1]){
            const a=point(10*s,i);
            k.beam(steel,a,point(10*s,i+1),1.6);
            if(k.detail){
              const b=point(10*s,i+1);
              k.beam(steel,[a[0],a[1]+2,a[2]],[b[0],b[1]+2,b[2]],.7);
              k.beam(steel,a,[b[0],b[1]+2,b[2]],.4);
            }
            if(i)k.beam(white,a,[a[0],11,a[2]],.23);
          }
          if(i>1&&i<n-2)k.beam(steel,point(i%2?10:-10,i),point(i%2?-10:10,i+1),.65);
        }
      }
      for(let j=-28;j<=28;j++)for(const x of [-5.5,5.5])k.box(white,x,11.06,j*8,.24,.1,4);
    }},
  {id:'kristusRajaJayapura',name:'Katedral Kristus Raja Jayapura',lon:140.7215094,lat:-2.5312024,h:25,zoom:76,pitch:32,
    outline:[[-22,-23.5,22,-23.5,22,23.5,-22,23.5]],draw:k=>{
      church(k,18,37,24,0x657c83,white);
    }},
  N.site("mandalaJayapura","Stadion Mandala Jayapura",140.7235042,-2.5306705,-1.18,224,151,23,354,k=>{
    N.stadium(k,224,151,23,N.red,0.65,true);
  },49),
  N.site("lokaUncen","Museum Loka Budaya Universitas Cenderawasih",140.660418,-2.610468,0,40,24,14,63,k=>{
    N.stilt(k,0,-2,36,15,7,N.cream,N.bronze,2);
    N.stairs(k,0,8,6,2,7);
  },32),
  N.site("sarwoJayapura","Museum Sarwo Edhie Wibowo",140.716673,-2.529053,0.03,24,14,8,38,k=>{
    N.hall(k,0,-1,21,9,0,5,N.white,N.green,5);
    N.tier(k,0,4,4,7,5,3,N.green,N.white);
    for(const s of N.sides)k.box(N.white,2.6*s,2,6,.35,4,.35);
  },32),
  N.site("terminalJayapura","Terminal Penumpang Pelabuhan Jayapura",140.711657,-2.545454,2.43,55,30,12,87,k=>{
    N.pier(k,55,30,N.sea,false);
  },41)
];
