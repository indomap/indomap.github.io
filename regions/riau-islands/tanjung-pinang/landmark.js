import { site, cupola, minaret, gold, sides, hall, stairs } from '../../sumatra-architecture.js';

export const sites=[
  site("sultanRiau","Masjid Raya Sultan Riau Penyengat",104.420335,0.929494,1.14,38,33,22,64,k=>{
    hall(k,0,0,26,18,0,7,0xffcb26,null,7);
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)cupola(k,i*8,j*5.8,7,5.6,3,0xa6ac73);
    for(const s of sides)for(const t of sides)minaret(k,s*13,t*9,21,gold,3.4);
    stairs(k,0,10,8,2,7);
  },32)
];
