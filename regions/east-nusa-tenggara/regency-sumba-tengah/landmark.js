import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("pasunga","Kampung Adat Pasunga",119.574965,-9.587774,0.2,66,38,16,104,k=>{
    for(const x of [-24,-8,8,24]){
      N.uma(k,x,-9,13,15);
      for(const s of N.sides)for(const t of N.sides)k.box(0x766c5d,x+s*2,1.1,8+t*1.4,1,2.2,1);
      k.box(0xaba596,x,2.5,8,7,.8,5);
    }
  },30)
];
