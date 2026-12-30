import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("bupatiOksibil","Kantor Bupati Pegunungan Bintang",140.639908,-4.890632,0,51,28,14,81,k=>{
    for(let i=0;i<2;i++)N.hall(k,0,-3,47,15,4*i,4,N.white,i===1?N.sea:null,10);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,4,9,.7,8,.7);
    N.gable(k,0,7,8,15,9,5,N.white,N.sea);
    N.stairs(k,0,10,8,1,4);
  },32)
];
