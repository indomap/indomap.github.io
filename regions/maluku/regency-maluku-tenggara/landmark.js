import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("rachmanKei","Masjid Ar-Rachman",132.909268,-5.803906,1.24,22,20,14,35,k=>{
    N.hall(k,0,-1,16,14,0,5,N.white,null,5);
    N.tier(k,0,-1,5,19,16,5,N.green,N.gold);
    N.cupola(k,0,-1,8,5,2.5,N.gold);
    for(const s of N.sides)k.box(N.white,s*4,2.5,8,.6,5,.6);
    N.stairs(k,0,7,6,1,4);
  },32)
];
