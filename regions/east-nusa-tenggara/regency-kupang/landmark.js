import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("bupatiKupang","Kantor Bupati Kupang",123.86426,-10.072847,0.74,190,52,22,300,k=>{
    for(const s of N.sides)for(const y of [1,6])N.hall(k,s*53,-5,66,23,y,5,N.white,y>1?N.red:null,14);
    N.hall(k,0,-3,41,31,1,12,N.cream,N.red,9);
    for(let i=-3;i<=3;i++)k.box(N.white,i*5,6.5,18,1,13,1);
    N.tier(k,0,15,13,36,15,6,N.red,N.white);
    N.stairs(k,0,18,22,1,5);
  },30)
];
