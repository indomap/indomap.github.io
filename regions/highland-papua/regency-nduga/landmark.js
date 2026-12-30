import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("bupatiNduga","Kantor Bupati Nduga",138.39983,-4.59996,-0.48,49,29,14,77,k=>{
    for(let i=0;i<2;i++)N.hall(k,0,-3,45,16,4*i,4,N.white,i===1?N.red:null,10);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,4,10,.7,8,.7);
    N.gable(k,0,7,8,15,9,5,N.white,N.red);
    N.stairs(k,0,10,8,1,4);
  },32)
];
