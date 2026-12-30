import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("bupatiSugapa","Kantor Bupati Intan Jaya",137.052155,-3.743888,1.54,57,29,14,90,k=>{
    for(let i=0;i<2;i++)N.hall(k,0,-3,53,16,4*i,4,N.white,i===1?N.sea:null,11);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,4,10,.7,8,.7);
    N.gable(k,0,7,8,15,9,5,N.white,N.sea);
    N.stairs(k,0,10,8,1,4);
  },32)
];
