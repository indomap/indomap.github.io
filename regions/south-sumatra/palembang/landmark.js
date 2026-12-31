import { site, circle, minaret, arcade, roof, globe, white, gold, slate, red, cream, green, sides, hall, stairs, fort, bridge } from '../../sumatra-architecture.js';

export const sites=[
  {...site("ampera","Jembatan Ampera",104.763715,-2.992025,-0.985,770,27,65,452,k=>{
    bridge(k,760,75,63,false);
    for(const s of sides){
      const x=s*37.5;
      // Clock and lettering face the approaching traffic.
      const face=k.frame(x+s*4.8,0,s*Math.PI/2);
      face(red,0,50,-1,24,10,2);
      face(0x642c27,0,58,-1,23,6,2);
      for(let j=-6;j<=6;j++)face(red,j*1.6,58,.06,.35,6,.22);
      for(const y of [56.5,59.5])face(red,0,y,.06,22,.24,.24);
      k.box(0x6a2625,x,64,0,11,.95,32);
      for(const [r,c,z] of [[4.6,slate,0],[4,white,.2]]){
        k.shape(globe,c,x+s*(4.8+z),50,0,.6,2*r,2*r);
      }
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6;
        face(slate,3.4*Math.sin(a),50+3.4*Math.cos(a),.55,.32,.45,.15);
      }
      face(slate,0,51.5,.6,.3,3,.2);
      face(slate,1,50,.6,2,.3,.2);
      face(0x145569,0,35,-1,22,3.5,2);
      face(0x145569,0,19,-1,22,4,2);
      for(const u of [-9,-8,8,9])face(slate,u,33,0,.15,38,.15);
      k.text('AMPERA',x+s*4.95,19,0,17,s*Math.PI/2,'#145569');
      for(const t of sides){
        k.box(red,x,43,t*9,8,30,.65);
        for(let i=0;i<9;i++){
          const u=s*(50+i*35);
          k.box(slate,u,14-i,10*t,.22,8,.22);
          k.box(white,u,18-i,t*9,2,.3,2.4);
        }
      }
    }
  },21),bearing:12},
  site("kutoBesak","Benteng Kuto Besak",104.759678,-2.991693,0.51,268,225,15,355,k=>{
    fort(k,243,160,8,0xe3dfc7,false);
    for(const s of sides){
      hall(k,s*58,-21,58,19,.5,6,cream,red,9);
      hall(k,s*57,22,50,15,.5,5,white,red,7);
      k.box(0xc7bba4,s*62,.56,0,108,.15,7);
      for(let j=-3;j<=3;j++)k.tree(s*18,14*j,6+Math.abs(j));
      k.box(0x417b56,s*7,6,86,1.6,11,2);
    }
    k.box(0xbcb49b,0,.58,0,10,.18,121);
    k.box(0x417b56,0,10.6,86,16,1,2);
    k.text('KUTO BESAK',0,9,86.6,13);
    k.box(0xbcae99,0,.96,99,218,1.92,23);
    k.box(slate,0,1.1,110.5,218,2.2,.7);
    for(const x of [-60,60]){
      circle(k,white,1.97,17,.09,x,100);
      circle(k,0x96856f,2.03,14,.09,x,100);
      circle(k,white,2.09,9,.09,x,100);
    }
    for(const s of sides)for(let j=1;j<=7;j++){
      k.tree(s*j*14,94,6+j%3);
      k.box(slate,s*j*14,4,107,.24,5,.24);
      k.box(white,s*j*14,6.3,107,.85,.85,.85);
    }
    // Silver belido above the fountain basin facing the Musi.
    circle(k,white,2.1,15,.7,27,101);
    circle(k,0x39879c,2.5,14,.15,27,101);
    k.shape(globe,0x8d9ca2,27,4,101,5,5,4);
    for(let j=-5;j<=5;j+=k.detail?1:2){
      const r=1.6-.18*Math.abs(j);
      k.shape(globe,0xc7cdd1,27+j,7+j*.58,101,k.detail?2.6:3.6,r*2,r);
    }
    k.shape(globe,slate,31.8,10.2,101.35,.45,.45,.45);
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
