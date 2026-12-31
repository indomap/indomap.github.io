import {pitch} from '../../pitch.js';
import * as N from '../../eastern-sites.js';
import { red } from '../../province-kit.js';
import { church } from '../../eastern-architecture.js';

export const sites=[
  {id:'xaveriusMerauke',name:'Katedral Santo Fransiskus Xaverius Merauke',lon:140.3905365,lat:-8.4865700,h:24,zoom:90,pitch:26,angle:-1.20428,
    outline:[[-20.5,-27.5,20.5,-27.5,20.5,27.5,-20.5,27.5]],draw:k=>{
      church(k,19,43,23,red,0xe6ce9f);
    }},
  {...N.site("katalpal","Stadion Katalpal",140.433658,-8.526786,1.5,220,160,22,348,k=>{
    pitch(k,0xbd624e,48,42);
    // Only the long west stand is roofed. Exposed bends flank the track.
    N.hall(k,0,72,116,10,0,12,N.cream,null,21);
    for(let i=0;i<16;i++){
      const y=1+i*.78,z=49+i*1.22;
      for(let j=-4;j<=4;j++){
        const c=[0xc7902b,0xb3482e,0x9b2333,0x922033,0x922033,0x22534b,0x22534b,0xa92d25,0xad4422][j+4];
        k.box(c,j*13,y/2,z,12.35,y,1.25);
        k.box(N.white,j*13+6.5,y/2,z,.7,y,1.25);
      }
    }
    for(let i=-10;i<=10;i++){
      const x=i*6,y=17+3*(1-(i/10)**2);
      k.box(N.red,x,y/2,74,.7,y,.7);
      k.beam(N.slate,[x,12,74],[x,y,47],.3);
      k.box(0x713531,x,y,62,6.05,.7,32);
      k.box(N.red,x,y-.5,46,6.1,1,.5);
      k.box(N.red,x,6,77.3,.7,12,.7);
    }
    for(const s of N.sides){
      for(const t of N.sides){
        k.box(N.slate,s*76,9,t*51,.7,18,.7);
        k.box(N.white,s*76,18,t*51,5.8,3.2,1);
      }
      k.box(N.ink,s*12,5,-53,.6,10,.6);
    }
    k.box(N.ink,0,11,-53,32,8,1);
    k.text('STADION KATALPAL',0,9,78,40);
  },42),bearing:-76},
  N.site("aqshaMerauke","Masjid Raya Al-Aqsha Merauke",140.400599,-8.493841,0.96,41,41,31,73,k=>{
    N.mosque(k,41,31,N.green,N.gold,2);
  },32),
  N.site("sota","Tugu Perbatasan Sota",141.019124,-8.42852,-.2,65,57,14,87,k=>{
    N.circle(k,N.stone,.58,28,1.16);
    N.circle(k,N.cream,1.23,23,.14);
    N.plinth(k,7,2,N.slate);
    for(let i=0;i<4;i++)k.box(i%2?N.red:N.white,0,2.75+i*1.5,0,2,1.5,2);
    k.box(N.slate,0,4,1,1.5,1,.2);
    for(const s of N.sides){
      k.box(N.white,-5,6,s*7,.18,12,.18);
      if(s<0){
        for(const t of N.sides)k.box(t<0?N.white:N.red,-5,11+t*.42,s*7+1.5,.1,.84,3);
      }else{
        k.box(N.ink,-5,11,8.5,.1,1.68,3);
        for(let j=0;j<8;j++)k.box(N.red,-4.92,11.84-(j+.5)*.105,7+(j+.5)*.375,.08,(j+.5)*.21,.38);
        k.box(N.gold,-4.82,11.4,9,.06,.26,.52);
      }
      for(let i=-2;i<=2;i++)k.tree(i*10,s*23,6+Math.abs(i));
      for(let i=0;i<8;i++){
        const a=i*.32;
        k.frame(16*s*Math.cos(a),16*s*Math.sin(a),-a)(i%2?N.white:N.ink,0,.36,0,.55,.72,4.9);
      }
    }
    // Patterned posts flank the dark entrance lintel.
    for(const s of N.sides)for(let i=0;i<4;i++){
      const z=s*(6+i*1.65),h=8.5-i;
      k.box(N.ink,25,h/2,z,1.55,h,1.52);
      for(let j=0;j<6;j++)k.box([N.red,N.gold,N.ink,N.white][(i+j)%4],25,(j+.6)*h/7,z,1.62,h/8,1.58);
    }
    k.box(0xa49e91,19,.5,0,13,1,10);
    k.box(0x3d4143,25,7,0,1.4,1.6,13);
    for(const s of N.sides)k.text('PLBN SOTA',25+s*.75,7,0,8,s*Math.PI/2,'#3d4143');
    for(let j=-12;j<=12;j++)k.box(N.ink,25,1.25,j*.42,.12,2.5,.12);
    k.box(N.ink,25,2.4,0,.15,.15,10.3);
  },24),
  N.site("kristusMerauke","Patung Kristus Raja Merauke",140.414273,-8.517718,0,18,18,17,40,k=>{
    N.plinth(k,12,5,N.stone);
    k.shape(N.cone,N.white,0,10,0,5,10,5);
    k.shape(N.globe,N.white,0,15.8,0,2.2,2.4,2.2);
    for(const s of N.sides){
      k.beam(N.white,[0,13,0],[s*5,14,1],.88);
      k.beam(N.white,[5*s,14,1],[6*s,15,1.7],.46);
    }
  },32)
];
