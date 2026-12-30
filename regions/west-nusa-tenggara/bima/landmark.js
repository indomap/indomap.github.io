import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("asiMbojo","Museum Asi Mbojo",118.727885,-8.453896,1.38,32,19,14,51,k=>{
    for(const y of [0,4.8])N.hall(k,0,-1,30,13,y,4.8,N.white,y?N.tile:null,9);
    N.hall(k,0,6,9,6,0,11,N.white,N.tile,3);
    N.stairs(k,0,9,6,1,4);
  },30),
  N.site("samparaja","Museum Samparaja",118.738873,-8.455152,0,27,21,11,43,k=>{
    N.stilt(k,0,-2,23,12,5,N.straw,N.palm,2);
    N.stairs(k,0,6,4,2,7);
  },30)
];
