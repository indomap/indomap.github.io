import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("bupatiDompu","Kantor Bupati Dompu",118.464279,-8.534547,0.43,40,20,15,63,k=>{
    for(const y of [0,4.5])N.hall(k,0,-2,38,14,y,4.5,N.cream,y?N.tile:null,9);
    for(const x of [-5,-3,3,5])k.box(N.white,x,4.5,9,.7,9,.7);
    N.gable(k,0,7,9,13,7,5,N.white,N.tile);
  },30)
];
