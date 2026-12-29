import { site, roof, wood, white, red, cream, sides, hall, stairs, fort } from '../../sumatra-architecture.js';

export const sites=[
  site("marlborough","Benteng Marlborough",102.251813,-3.787138,0.96,175,158,13,248,k=>{
    fort(k,132,112,6,0x87735e,true);
  },55),
  site("bungKarnoBengkulu","Rumah Pengasingan Bung Karno",102.261265,-3.799028,1.56,23,14,8,38,k=>{
    hall(k,0,0,19,10,0,4.6,white,red,5);
    for(const s of sides)k.box(white,s*3,2.4,7,.55,4.8,.55);
    k.shape(roof,red,0,5.4,6,8,2.2,5);
    stairs(k,0,7,6,.8,3);
  },32),
  site("fatmawati","Rumah Fatmawati",102.265388,-3.798282,0.05,18,18,12,36,k=>{
    hall(k,0,0,14,11,2.3,4.2,wood,red,5);
    for(let i=-2;i<=2;i++){
      for(const s of sides)k.box(wood,i*3,1.2,s*4,.4,2.4,.4);
      k.box(cream,i*3,4.1,7,.25,4,.25);
    }
    k.box(wood,0,2.2,6,14,.4,3);
    k.box(red,0,6.3,6,15,.4,4);
    stairs(k,0,7,3,2.3,7);
  },32),
  site("jamikBengkulu","Masjid Jamik Bengkulu",102.262129,-3.792349,1.04,35,31,21,58,k=>{
    hall(k,0,0,26,22,0,6,white,null,7);
    for(let i=0;i<3;i++){
      const w=31-i*9;
      k.box(cream,0,6+i*4,0,w-5,1,w-5);
      k.shape(roof,red,0,9+i*4,0,w,6,w);
    }
  },32)
];
