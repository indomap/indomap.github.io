import * as S from '../../sulawesi-architecture.js';
import { green } from '../../province-kit.js';
import { prayerHall, stiltHouse } from '../../sulawesi.js';

export const sites=[
  {id:'otanaha',name:'Benteng Otanaha',lon:123.00835,lat:0.548601,h:7,zoom:97,pitch:33,
    outline:[[-39,-31,39,-31,39,31,-39,31]],draw:k=>{
      for(const [x,z,r] of [[-20,-11,14],[15,-12,12],[4,15,11]]){
        for(let j=1;j<24;j++){
          const a=j*Math.PI/12,h=5+Math.sin(j*4);
          const f=k.frame(x+r*Math.sin(a),z+r*Math.cos(a),a);
          f(0x867b67,0,h/2,0,r*.31,h,2.6);
          f(0xad9877,0,h,0,r*.31,.4,2.8);
          if(k.detail)for(let i=1;i<5;i++)f(0x665743,0,i,0,r*.29,.1,2.7);
        }
      }
    }},
  {id:'dulohupa',name:'Rumah Adat Dulohupa',lon:123.056117,lat:0.553212,h:11,zoom:69,pitch:33,angle:-0.16,
    outline:[[-23,-12,23,-12,23,12,-23,12]],draw:k=>stiltHouse(k,40,14,1,0x935232)},
  {id:'baiturrahimGorontalo',name:'Masjid Agung Baiturrahim Gorontalo',lon:123.060309,lat:0.537908,h:38,zoom:115,pitch:33,angle:-0.26,
    outline:[[-25,-34,25,-34,25,34,-25,34]],draw:k=>prayerHall(k,green,35,51,38)},
  S.site("naniWartabone","Monumen Nani Wartabone",123.058868,0.530403,0,12,12,10,24,k=>{
    for(let i=0;i<3;i++)k.box(S.slate,0,.2+i*.4,0,9-i*2,.4,8-i*2);
    k.box(S.white,0,2.6,0,3.4,3,3.4);
    k.box(S.ink,0,2.7,1.72,2.5,1.6,.1);
    S.figure(k,0,4,0,5.4,S.bronze,true);
  },16),
  S.site("hunto","Masjid Hunto Sultan Amai",123.054626,0.534077,-0.26,25,20,19,45,k=>{
    S.arcade(k,22,17,7,S.green);
    S.cupola(k,0,0,8,11,6,S.gold);
    for(const s of S.sides)S.cupola(k,8*s,6,8,4,2,S.green);
  },30),
  S.site("talumolo","Jembatan Talumolo II",123.07653,0.53233,1.535,223,16,35,352,k=>{
    S.crossing(k,222,12,140,6,'arch');
  },23)
];
