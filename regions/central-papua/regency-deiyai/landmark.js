import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("tigi","SMA Negeri 2 Tigi",136.286149,-4.045255,0,76,56,9,120,k=>{
    N.hall(k,0,-19,62,12,0,5,N.white,N.red,14);
    for(const s of N.sides)N.hall(k,s*27,7,13,31,0,4,N.cream,N.red,3);
    k.box(0xbbb398,0,.16,5,36,.28,32);
    k.box(N.slate,0,4,-8,.18,8,.18);
    for(const s of N.sides)k.box(s>0?N.red:N.white,1.3,7+s*.4,-8,2.6,.8,.1);
  },44)
];
