import { site, circle, minaret, drum, roof, wood, white, gold, slate, red, ink, sides, skin, hall, stairs, mosque } from '../../sumatra-architecture.js';

export const sites=[
  site("baiturrahmanAceh","Masjid Raya Baiturrahman",95.317197,5.553626,1.22,100,133,55,177,k=>{
    mosque(k,74,57,14,ink,7,43);
    for(const s of sides)for(let i=0;i<3;i++)for(let j=0;j<2;j++){
      const x=s*(15+i*13),z=46+j*15;
      circle(k,gold,6,.5,12,x,z);
      k.shape(roof,white,x,12,z,13,3,13);
    }
    k.box(0x58bfc2,0,.4,55,15,.7,32);
    minaret(k,0,76,53,ink,8);
  },32),
  site("tsunamiAceh","Museum Tsunami Aceh",95.315207,5.547791,-0.19,106,66,28,126,k=>{
    for(let j=-4;j<=4;j++)for(const s of sides)k.box(slate,j*8,4,s*12,1.4,8,1.4);
    k.shape(drum,ink,0,14,0,96,17,57);
    k.shape(drum,slate,0,23,0,101,1.5,61);
    circle(k,red,24,17,5,16,0);
    circle(k,ink,26.6,14,.2,16,0);
    for(let j=0;j<72;j++){
      const a=j*Math.PI/36,x=50*Math.sin(a),z=30*Math.cos(a);
      const f=k.frame(x,z,Math.atan2(x/2500,z/900));
      f(white,0,14,0,.64,18,.65);
      if(k.detail)for(let i=0;i<6;i++)f(white,i%2?.62:-.62,7+i*2.75,0,2.3,.65,.7);
    }
    stairs(k,0,28,10,5,16);
  },38),
  site("pltdApung","Kapal PLTD Apung",95.306792,5.546418,-1.5,64,22,22,88,k=>{
    k.box(ink,0,3,0,62,6,18);
    k.box(red,0,1,0,62,1.8,18.2);
    k.box(white,0,6,0,63,.6,18.6);
    hall(k,-8,0,35,14,6.2,6,white,null,10);
    hall(k,19,0,11,15,6.2,8,white,null,6);
    for(let i=0;i<5;i++)circle(k,slate,14,1.5,6,-19+i*5,-4);
    for(const s of sides)for(let i=-15;i<=15;i++)k.box(gold,i*2,6.8,s*9,.09,1.5,.09);
    k.beam(white,[21,14,0],[21,22,0],.16);
  },32),
  site("rumohAceh","Rumoh Aceh · Museum Aceh",95.320973,5.549332,-0.03,35,17,15,51,k=>{
    for(let i=-4;i<=4;i++)for(const z of [-5,0,5])circle(k,wood,1.6,.43,3.2,i*3.5,z);
    hall(k,0,0,29,11,3,4,wood,null,9);
    for(const s of sides)k.box(gold,0,3.6,s*5.6,29,.5,.2);
    skin(k,0x57382b,(u,v)=>[u*16,7+6*(1-Math.abs(v)),v*7],1,2);
    for(const s of sides)for(let i=0;i<8;i++)k.box(i%2?red:gold,s*14.5,7+i*.65,0,.3,.7,11-i*1.35);
    stairs(k,0,5.8,2.7,3,9);
  },32)
];
