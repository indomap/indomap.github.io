import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("bupatiMansel","Kantor Bupati Manokwari Selatan",134.173317,-1.483972,-0.57,63,31,18,100,k=>{
    for(let i=0;i<3;i++)N.hall(k,0,-3,59,17,4*i,4,N.white,i===2?N.red:null,13);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,6,10,.7,12,.7);
    N.gable(k,0,8,12,15,10,5,N.white,N.red);
    N.stairs(k,0,11,8,1,4);
  },32)
];
