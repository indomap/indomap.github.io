import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("ntBentengAsaKota","Benteng Asa Kota",118.696276,-8.396666,0.4,70,34,6,111,k=>{
    for(let i=-6;i<=6;i++){
      const z=i*i*.37;
      k.frame(i*5,z,-Math.atan(.15*i))(N.slate,0,2,0,6,4,3);
      k.box(0x786c5c,i*5,5,z,3,2,3);
    }
  },30),
  N.site("rayaSape","Masjid Raya Sape",118.982893,-8.566411,1.18,41,36,25,65,k=>{
    N.mosque(k,36,25,N.green,N.cream,2);
  },30)
];
