import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("bupatiIlaga","Kantor Bupati Puncak",137.641433,-3.97167,0,46,25,14,73,k=>{
    for(let i=0;i<2;i++)N.hall(k,0,-2,42,14,4*i,4,N.white,i===1?N.red:null,9);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,4,8,.7,8,.7);
    N.gable(k,0,6,8,15,8,5,N.white,N.red);
    N.stairs(k,0,8,8,1,4);
  },32)
];
