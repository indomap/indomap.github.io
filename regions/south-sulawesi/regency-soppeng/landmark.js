import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("villaYuliana","Villa Yuliana",119.886814,-4.348728,-0.06,21,13,16,38,k=>{
    for(let i=0;i<2;i++)S.hall(k,0,0,19,11,i*4.5,4.5,S.white,i?S.red:null,5);
    S.hall(k,6,4,7,7,0,11,S.cream,null,2);
    S.tier(k,6,4,11,8,8,5,S.red,S.white);
    k.box(S.white,-3,4.5,6,11,.45,3);
    for(let i=-4;i<=1;i++)k.box(S.wood,i*2,5,7,.2,9,.2);
  },30)
];
