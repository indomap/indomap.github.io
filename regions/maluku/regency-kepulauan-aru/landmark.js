import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("bupatiAru","Kantor Bupati Kepulauan Aru",134.214523,-5.775233,-0.38,32,23,14,51,k=>{
    for(let i=0;i<2;i++)N.hall(k,0,-2,28,13,4*i,4,N.white,i===1?N.red:null,6);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,4,8,.7,8,.7);
    N.gable(k,0,6,8,15,7,5,N.white,N.red);
    N.stairs(k,0,8,8,1,4);
  },32)
];
