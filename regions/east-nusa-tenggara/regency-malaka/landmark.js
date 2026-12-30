import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("kaberanrai","Rumah Adat Keraton Kaberanrai",124.92077,-9.650174,0,34,32,10,54,k=>{
    for(const s of N.sides){
      const x=s*10,z=-s*9;
      N.stilt(k,x,z,8,6,3,N.wood,N.palm,1.5);
      N.tier(k,x,z,4.5,11,9,5.5,N.palm,N.straw);
    }
  },30)
];
