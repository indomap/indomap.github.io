import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("bupatiHaltim","Kantor Bupati Halmahera Timur",128.283585,0.677887,2.47,51,33,14,81,k=>{
    for(let i=0;i<2;i++)N.hall(k,0,-3,47,18,4*i,4,N.white,i===1?N.sea:null,10);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,4,11,.7,8,.7);
    N.gable(k,0,8,8,15,11,5,N.white,N.sea);
    N.stairs(k,0,11,8,1,4);
  },32)
];
