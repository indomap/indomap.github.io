import { site, circle, globe, white, gold, green, sides } from '../../sumatra-architecture.js';

export const sites=[
  site("kmNolSabang","Tugu Kilometer Nol Indonesia",95.21679,5.905968,0,23,23,25,48,k=>{
    for(let i=0;i<4;i++)circle(k,white,.5+i,21-i*2,1);
    for(const s of sides)for(const t of sides)k.beam(white,[s*6,3,t*6],[s*3,19,t*3],.87);
    circle(k,green,19,12,1.4);
    k.shape(globe,gold,0,22,0,5,5,5);
    k.text('KM 0',0,10,5,8);
  },32)
];
