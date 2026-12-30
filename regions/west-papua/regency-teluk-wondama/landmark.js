import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("wondama","Kantor Bupati Teluk Wondama",134.536167,-2.827746,1.54,25,21,14,40,k=>{
    for(let i=0;i<2;i++)N.hall(k,0,-2,21,12,4*i,4,N.white,i===1?N.sea:null,5);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,4,7,.7,8,.7);
    N.gable(k,0,5,8,15,7,5,N.white,N.sea);
    N.stairs(k,0,7,8,1,4);
  },32)
];
