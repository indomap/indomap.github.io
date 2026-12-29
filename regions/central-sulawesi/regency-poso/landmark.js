import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("kasintuwu","Stadion Kasintuwu Poso",120.76012,-1.38104,0.66,97,77,15,153,k=>{
    k.box(0x5a9845,0,.2,0,93,.4,56);
    for(const s of S.sides){
      k.box(S.white,0,.45,s*26,88,.1,.3);
      k.box(S.white,s*44,.45,0,.3,.1,52);
      k.box(S.white,s*44,1.5,0,.2,.2,7);
      for(const t of S.sides)k.box(S.white,s*44,1,t*3.5,.2,1,.2);
    }
    for(let i=0;i<8;i++)k.box(i%2?S.sea:S.white,0,.6+i*.42,-28-i,68,1+i*.84,1.1);
    for(let i=-4;i<=4;i++)k.box(S.slate,i*8,6,-36,.6,12,.6);
    k.box(S.red,0,12,-32,70,1,13);
  },46)
];
