import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("speedBintuni","Dermaga Perahu Cepat Bintuni",133.527403,-2.113694,0,30,62,9,98,k=>{
    N.stilt(k,0,-20,23,10,4,N.cream,N.sea,1.5);
    k.box(N.wood,0,1.4,3,4,.6,34);
    k.box(N.wood,0,1.4,24,24,.6,9);
    for(const s of N.sides)for(let j=0;j<8;j++)k.box(N.slate,s*1.9,1.3,j*5-14,.24,2.6,.24);
  },32)
];
