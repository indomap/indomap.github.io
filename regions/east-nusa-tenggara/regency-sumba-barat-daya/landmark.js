import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("ratenggaro","Kampung Adat Ratenggaro",119.003055,-9.627721,0.4,60,88,25,139,k=>{
    for(const s of N.sides)for(let i=-2;i<=2;i++){
      N.uma(k,s*(18-i),i*17,13,24-2*Math.abs(i)+(s-1),i%2?N.palm:N.straw);
      k.box(0x7d7769,s*4,.8,i*11,3,1.6,4);
      k.box(0xb4a583,s*4,1.7,i*11,4,.4,5);
    }
  },38),
  N.site("rumahBudayaSumba","Rumah Budaya Sumba",119.215122,-9.433306,0,53,25,17,84,k=>{
    N.uma(k,-16,0,15,16);
    N.hall(k,9,-3,26,14,1,5,N.sand,N.palm,5);
    N.stairs(k,9,4,5,1,4);
  },30)
];
