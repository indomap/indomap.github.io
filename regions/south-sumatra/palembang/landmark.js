import { site, circle, minaret, arcade, roof, globe, white, gold, slate, red, green, sides, hall, stairs, fort, bridge } from '../../sumatra-architecture.js';

export const sites=[
  site("ampera","Jembatan Ampera",104.763715,-2.992025,-0.985,770,27,65,452,k=>{
    bridge(k,760,75,63,false);
  },25),
  site("kutoBesak","Benteng Kuto Besak",104.759678,-2.991693,0.51,268,187,15,335,k=>{
    fort(k,243,160,8,0xd8c6a0,false);
  },51),
  site("badaruddin","Museum Sultan Mahmud Badaruddin II",104.76106,-2.990287,0.48,42,30,19,73,k=>{
    hall(k,0,0,36,20,0,5,white,null,9);
    hall(k,0,0,36,20,5,6,white,red,9);
    for(let i=-4;i<=4;i++)k.box(white,i*4,5,11,.8,10,1);
    stairs(k,0,11,9,5,14);
  },32),
  site("monpera","Monpera Palembang",104.760696,-2.989701,0.5,43,42,21,79,k=>{
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      k.frame(0,0,a)(white,0,8,11,8,16,12);
      k.frame(0,0,a)(slate,0,7,17,4,9,.3);
    }
    circle(k,white,10,21,20);
    k.shape(globe,gold,0,13,17.3,5,5,1);
    for(const s of sides)k.beam(gold,[0,13,17.5],[s*6,16,17.5],.9);
    stairs(k,0,17,7,4,11);
  },32),
  site("masjidPalembang","Masjid Agung Sultan Mahmud Badaruddin I",104.760249,-2.987908,1.45,103,70,50,151,k=>{
    arcade(k,88,54,9,green);
    for(let i=0;i<3;i++)k.shape(roof,green,0,16+i*7,0,60-17*i,15,56-15*i);
    minaret(k,44,25,47,green,6);
    minaret(k,-38,25,29,red,5);
  },32)
];
