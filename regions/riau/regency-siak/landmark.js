import { site, roof, globe, white, gold, slate, ink, cream, sides, hall, stairs } from '../../sumatra-architecture.js';

export const sites=[
  site("istanaSiak","Istana Siak Sri Indrapura",102.049013,0.794821,0.82,37,33,20,64,k=>{
    for(let i=0;i<2;i++)hall(k,0,0,31,25,i*5.4,5.4,cream,i?slate:null,9);
    for(const s of sides)for(const t of sides){
      k.box(white,s*13,6,t*10,6,12,6);
      k.shape(roof,ink,s*13,15,t*10,7,6,7);
      k.shape(globe,gold,s*13,18,t*10,1,1,1);
    }
    hall(k,0,13,10,5,0,13,cream,ink,3);
    stairs(k,0,16,7,1.5,5);
  },32)
];
