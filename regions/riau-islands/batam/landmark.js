import { site, circle, minaret, arcade, roof, globe, white, gold, slate, red, cream, sides, hall, stairs, bridge } from '../../sumatra-architecture.js';

export const sites=[
  site("barelang","Jembatan Barelang I",104.041595,0.981541,-0.942,648,29,119,810,k=>{
    bridge(k,640,350,116,true);
    for(const s of sides){
      for(const y of [29,71,90])k.box(white,s*175,y,0,4,2.2,28*(116-y)/110);
      for(let j=0;j<14;j++){
        const x=s*(10+j*22),y=Math.max(1,12-Math.max(0,Math.abs(x)-195)*.11);
        k.box(slate,x,y+4,s*8.5,.2,8,.2);
        k.box(white,x,y+8,s*7.6,.35,.25,2);
      }
    }
  },27),
  site("dutaMaitreya","Maha Vihara Duta Maitreya",104.034725,1.129439,0.08,89,57,21,117,k=>{
    for(let i=0;i<3;i++)hall(k,0,0,78,40,6*i,6,cream,null,17);
    for(let i=-6;i<=6;i++)k.box(red,i*5.7,9,23,1.2,18,1.2);
    k.box(red,0,18,0,86,1.4,50);
    k.box(white,0,19,0,80,1,45);
    for(const s of sides){
      circle(k,red,1.5,5,3,s*17,28);
      k.shape(globe,gold,s*17,5,28,5,5,4);
      k.shape(globe,gold,s*17,8,28,3,3,3);
    }
    stairs(k,0,24,25,4,10);
  },32),
  site("agungBatam","Masjid Agung Batam",104.053079,1.125699,-0.42,76,60,68,130,k=>{
    arcade(k,56,46,9,cream);
    for(let i=0;i<3;i++)k.shape(roof,i===2?0x456c70:slate,0,16+i*5,0,63-i*12,15,54-i*10);
    minaret(k,34,19,66,slate,6);
  },32)
];
