import { site, circle, cone, brick, temple } from '../../sumatra-architecture.js';

export const sites=[
  site("muaraTakus","Candi Mahligai · Muara Takus",100.641951,0.336014,0.28,28,29,19,44,k=>{
    temple(k,16,16,4);
    for(let i=0;i<12;i++)circle(k,i%2?brick:0x90452b,5+i*.86,8-i*.26,.95);
    k.shape(cone,brick,0,16,0,6,4,6);
  },32)
];
