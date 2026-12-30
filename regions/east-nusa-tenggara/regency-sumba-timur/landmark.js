import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("prailiu","Kampung Raja Prailiu",120.276687,-9.659131,1.07,45,25,17,71,k=>{
    for(const x of [-15,0,15]){
      N.uma(k,x,-4,12,x?13:16,N.straw);
      for(const s of N.sides)k.box(N.slate,x+s,1,8,.8,2,3);
      k.box(0x99918a,x,2,8,4,.6,4);
    }
  },30),
  N.site("wunga","Kampung Adat Wunga",119.940445,-9.376339,0.11,91,69,16,144,k=>{
    for(const [x,z,h] of [[-32,0,14],[-23,-20,12],[0,-23,15],[21,-16,11],[34,3,12],[10,16,14],[-18,18,10]])N.uma(k,x,z,14,h);
  },30)
];
