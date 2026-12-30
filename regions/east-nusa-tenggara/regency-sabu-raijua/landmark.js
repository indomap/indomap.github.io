import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("bupatiSabu","Kantor Bupati Sabu Raijua",121.878212,-10.452609,0.59,125,69,23,198,k=>{
    for(const s of N.sides)N.hall(k,s*37,0,35,36,1,8,N.sand,N.tile,7);
    N.hall(k,0,-7,39,32,1,12,N.white,N.tile,9);
    N.bale(k,0,15,20,12);
    N.stairs(k,0,21,13,1,5);
  },30)
];
