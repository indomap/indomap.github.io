import { site, circle, cupola, roof, cone, white, gold, slate, green, ink, cream, sides, hall, clock } from '../../sumatra-architecture.js';

export const sites=[
  site("gentalaArasy","Menara Gentala Arasy",103.614269,-1.585081,0,25,25,82,135,k=>{
    hall(k,0,0,21,19,0,9,cream,green,5);
    k.box(white,0,35,0,9,54,9);
    for(const s of sides)for(const t of sides)k.box(gold,s*4.5,34,t*4.5,1,52,1);
    for(const y of [17,49,55,64])k.box(green,0,y,0,13,1,13);
    k.box(cream,0,59,0,11,9,11);
    clock(k,59,4,5.6);
    k.shape(roof,green,0,68,0,14,8,14);
    k.shape(cone,gold,0,75,0,3,10,3);
  },20),
  site("kerisSiginjai","Tugu Keris Siginjai",103.607862,-1.630512,0,34,34,30,55,k=>{
    circle(k,slate,1,32,2);
    for(let i=0;i<9;i++){
      const a=i*Math.PI*2/9;
      k.beam(gold,[13*Math.sin(a),1,13*Math.cos(a)],[3*Math.sin(a),14,3*Math.cos(a)],.6);
    }
    circle(k,ink,14,8,2);
    for(let i=0;i<14;i++)k.box(gold,.6*Math.sin(i),15+i,0,3-i*.19,1.32,1.1);
    k.box(gold,0,15,0,7,1,2);
  },32),
  site("alfalahJambi","Masjid Agung Al-Falah",103.608285,-1.594178,1.15,82,78,39,132,k=>{
    k.box(white,0,.75,0,74,1.5,65);
    for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++){
      circle(k,white,7,1.3,12,i*6.8,j*7);
      if(k.detail)circle(k,gold,12,2,1,i*6.8,j*7);
    }
    k.box(white,0,13,0,76,1.7,66);
    cupola(k,0,0,14,32,15,gold);
  },32)
];
