import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("pinisiBulukumba","Tugu Pinisi Bulukumba",120.192923,-5.559234,-0.14,32,32,22,52,k=>{
    S.circle(k,S.slate,.7,23,1.4);
    S.circle(k,S.white,3,7,4);
    k.box(S.wood,0,6,0,17,3,5);
    for(const s of S.sides){
      k.beam(S.wood,[s*7,6,0],[s*11,9,0],1.4);
      const x=4*s,top=20+s;
      k.beam(S.teak,[x,7,0],[x,top,0],.22);
      S.skin(k,S.white,(u,v)=>[x+3.6*u*(1-v)/2,9+(top-9)*(v+1)/2,1-u*u],4,1);
      S.skin(k,S.cream,(u,v)=>[x+s*(u+1)*3.6*(1-v)/2,9+(top-9)*(v+1)/2,-.3],1,1);
    }
  },22)
];
