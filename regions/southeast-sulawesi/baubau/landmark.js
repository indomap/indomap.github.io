import * as S from '../../sulawesi-architecture.js';
import { circle, wood, white, gold, globe, roof } from '../../province-kit.js';
import { stiltHouse } from '../../sulawesi.js';

export const sites=[
  {id:'maligeButon',name:'Keraton Malige',lon:122.606813,lat:-5.457838,h:22,zoom:61,pitch:33,
    outline:[[-15,-9,15,-9,15,9,-15,9]],draw:k=>stiltHouse(k,26,11,4,0xb67642)},
  {id:'masjidKeratonButon',name:'Masjid Keraton Buton',lon:122.602058,lat:-5.473813,h:25,zoom:80,pitch:33,
    outline:[[-19,-19,19,-19,19,19,-19,19]],draw:k=>{
      k.box(white,0,3.6,0,26,7.2,26);
      for(let j=0;j<3;j++){
        const w=34-j*10;
        k.shape(roof,0x695041,0,9+j*5,0,w,8,w);
        k.box(wood,0,7+j*5,0,w*.52,5,w*.52);
      }
      for(let i=-3;i<=3;i++)k.box(wood,i*4,3,14,.65,6,.65);
      circle(k,gold,23,.45,4);
      k.shape(globe,gold,0,24,0,1.5,1.5,1.5);
    }},
  S.site("nagaKamali","Patung Naga Pantai Kamali",122.6066,-5.454656,2.98,13,13,11,26,k=>{
    const jade=0x347464;
    S.circle(k,S.slate,.65,10,1.3);
    k.shape(S.globe,jade,0,4,-1,5,7,5);
    k.shape(S.globe,jade,0,7,0,5.7,4.6,5);
    k.shape(S.globe,S.red,0,5.7,2.1,4.2,2.6,5);
    k.shape(S.globe,jade,0,7,3,4.6,2.1,5);
    k.shape(S.globe,jade,0,4.7,3,4.4,1.1,5);
    for(const s of S.sides){
      k.shape(S.globe,S.white,s*1.9,8,1.5,1.25,1.4,1.4);
      k.shape(S.globe,S.ink,s*1.9,8,2.1,.65,.8,.65);
      k.beam(S.gold,[s*1.4,8,-1],[s*2.8,10.6,-3],.36);
      k.beam(S.gold,[s,7,5],[s*4,6,4],.15);
      k.beam(S.gold,[s*4,6,4],[s*5,8,3],.15);
      for(let j=0;j<4;j++)k.shape(S.cone,S.white,s*1.5,5.5,2+j*.7,.53,1,.53);
    }
  },19)
];
