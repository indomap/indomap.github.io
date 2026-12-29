import { site, brick, sides, temple } from '../../sumatra-architecture.js';

export const sites=[
  site("gumpung","Candi Gumpung",103.666931,-1.477203,1.58,23,25,6,45,k=>{
    temple(k,18,17,2);
    for(const s of sides){
      k.box(brick,s*5,3.6,0,2,3,12);
      k.box(brick,0,3.6,s*5,10,3,2);
    }
    k.box(0x75351e,0,2.43,0,8,.14,8);
  },32),
  site("tinggiMuaro","Candi Tinggi",103.668976,-1.476974,1.64,49,46,11,75,k=>{
    temple(k,26,26,7);
    for(const s of sides)for(const t of sides)k.box(brick,s*18,1,t*18,6,2,6);
  },32),
  site("kedatonMuaro","Candi Kedaton",103.644169,-1.477544,1.56,57,46,8,88,k=>{
    temple(k,32,26,4);
    for(const s of sides){
      k.box(brick,s*22,1,0,4,2,39);
      for(const t of sides)k.box(brick,s*12,5.5,t*8,4,2,4);
    }
  },32)
];
