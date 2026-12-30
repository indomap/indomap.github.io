import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("bupatiTTU","Kantor Bupati Timor Tengah Utara",124.492848,-9.516017,0,70,32,17,111,k=>{
    for(const s of N.sides)N.hall(k,s*20,-3,24,16,1,7,N.white,N.tile,6);
    N.hall(k,0,0,16,23,1,11,N.cream,N.tile,3);
    N.stairs(k,0,12,8,1,4);
  },30)
];
