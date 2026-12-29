import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("trikoraLembeh","Tugu Trikora Lembeh",125.197724,1.431963,-1.7,28,28,25,59,k=>{
    for(let i=0;i<4;i++)k.box(S.slate,0,i+.5,0,23-3*i,1,15-2*i);
    for(const s of S.sides){
      k.beam(S.white,[s*4,4,0],[s*2,23,0],1.8);
      k.box(S.white,s*3,12,0,3,16,4);
      k.box(S.red,s*3,17,2.1,3,.95,.18);
    }
    k.box(S.ink,0,6,2,9,4,.6);
    S.stairs(k,0,7,8,4,12);
  },20)
];
