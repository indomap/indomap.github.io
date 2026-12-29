import { site, wood, white, gold, green, cream, glass, sides, skin, hall, stairs, mosque } from '../../sumatra-architecture.js';

export const sites=[
  site("annurRiau","Masjid Agung An-Nur",101.450804,0.52667,1.12,90,103,54,148,k=>{
    mosque(k,67,56,16,green,5,51);
    k.box(0x409399,0,.5,52,29,.7,30);
    for(const s of sides)for(let i=0;i<5;i++)k.tree(s*19,40+6*i,6);
  },32),
  site("soemanHs","Perpustakaan Soeman HS",101.446476,0.515539,-0.01,136,46,45,164,k=>{
    for(let i=0;i<6;i++){
      k.box(glass,0,2.4+i*4.6,0,102,4.6,32);
      k.box(white,0,4.6+i*4.6,0,104,.6,33);
    }
    for(const s of sides){
      for(let j=-10;j<=10;j++)k.box(cream,j*5,14,s*16.5,.55,28,1);
      for(let i=0;i<3;i++)skin(k,i===2?0x80533b:white,(u,v)=>[u*(62+i*2),28+i*1.3+11*Math.abs(u)**.62,21*v],40,1);
      k.beam(wood,[0,3,s*18],[s*56,38,s*18],1.2);
    }
    k.text('SOEMAN HS',0,22,17.5,26);
  },22),
  site("idrusTintin","Anjung Seni Idrus Tintin",101.455838,0.477918,-0.03,86,45,31,116,k=>{
    hall(k,0,0,79,32,0,13,cream,0x39736c,15);
    hall(k,0,4,38,30,12,6,gold,green,7);
    hall(k,0,12,19,18,17,5,cream,green,5);
    for(let i=-3;i<=3;i++)k.box(white,i*4.5,7,19,.9,14,1);
    stairs(k,0,20,29,4,11);
  },32)
];
