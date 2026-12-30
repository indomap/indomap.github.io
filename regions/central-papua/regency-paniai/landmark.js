import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("bupatiPaniai","Kantor Bupati Paniai",136.421658,-3.941589,-0.43,70,35,18,111,k=>{
    for(let i=0;i<3;i++)N.hall(k,0,-4,66,19,4*i,4,N.white,i===2?N.red:null,14);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,6,12,.7,12,.7);
    N.gable(k,0,9,12,15,11,5,N.white,N.red);
    N.stairs(k,0,12,8,1,4);
  },32)
];
