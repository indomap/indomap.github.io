import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("bupatiRote","Kantor Bupati Rote Ndao",123.062589,-10.757935,0,63,33,16,100,k=>{
    N.gallery(k,60,31,7,N.white,N.red,13);
    N.gable(k,0,9,8,15,10,7,N.cream,N.red);
    for(const s of N.sides)k.box(N.cream,s*6,4,13,.8,8,.8);
  },30)
];
