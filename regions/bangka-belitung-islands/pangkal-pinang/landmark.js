import { site, white, red, sides, hall } from '../../sumatra-architecture.js';

export const sites=[
  site("timahBangka","Museum Timah Indonesia",106.10943,-2.12056,0.32,43,23,10,68,k=>{
    hall(k,0,0,37,14,0,5,white,red,9);
    for(const s of sides)hall(k,s*15,5,9,11,0,5.6,white,red,2);
    for(let i=-3;i<=3;i++)k.box(white,i*3,2.5,9,.45,5,.45);
    k.box(red,0,5,8,24,.5,4);
    k.text('MUSEUM TIMAH',0,4.1,9.5,11);
  },32)
];
