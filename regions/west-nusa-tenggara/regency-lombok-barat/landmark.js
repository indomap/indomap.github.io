import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("lingsar","Pura Lingsar",116.180137,-8.575809,0,72,53,15,114,k=>{
    N.court(k,69,48);
    N.terrace(k,-16,-7,30,27,3);
    N.meru(k,-21,-9,3,3);
    N.bale(k,-9,-6,9,8,3);
    k.box(N.water,16,.43,0,22,.25,27);
    N.gate(k,0,22,11);
  },30),
  N.site("ntPuraBatuBolong","Pura Batu Bolong",116.056493,-8.510371,0,26,24,18,41,k=>{
    for(const s of N.sides)k.box(N.slate,s*7,2.4,0,8,4.8,12);
    k.box(N.slate,0,5,0,22,2,12);
    N.meru(k,-5,0,3,6);
    N.gate(k,7,1,6);
    N.stairs(k,7,5,5,6,10);
  },30),
  N.site("ntTamanNarmada","Taman Narmada",116.205322,-8.595974,0.21,192,74,21,303,k=>{
    N.court(k,188,70);
    k.box(N.water,-39,.42,0,90,.25,48);
    for(let i=0;i<3;i++)N.terrace(k,49+i*10,0,78-i*20,61-i*11,2+i*2);
    N.meru(k,72,-9,5,6);
    N.bale(k,68,9,18,9,6);
    N.bale(k,24,0,16,11,2);
  },48)
];
