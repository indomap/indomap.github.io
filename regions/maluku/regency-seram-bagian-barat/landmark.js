import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("bupatiPiru","Kantor Bupati Seram Bagian Barat",128.230013,-3.06646,2.16,85,38,18,134,k=>{
    for(let i=0;i<3;i++)N.hall(k,0,-4,81,21,4*i,4,N.white,i===2?N.red:null,17);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,6,13,.7,12,.7);
    N.gable(k,0,10,12,15,12,5,N.white,N.red);
    N.stairs(k,0,13,8,1,4);
  },32)
];
