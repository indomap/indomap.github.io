import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("cintaHabibie","Monumen Cinta Sejati Habibie dan Ainun",119.621994,-4.012608,0,20,16,5,16,k=>{
    S.circle(k,S.slate,.3,8,.6);
    k.box(S.white,0,1,0,4.5,1,3);
    S.figure(k,-.64,1.5,0,3.2,S.bronze,false);
    S.figure(k,.64,1.5,0,3,S.bronze,false,true);
    k.box(S.teak,-.64,4.71,0,.56,.24,.58);
    k.shape(S.globe,S.bronze,.64,4.09,-.13,.8,1.12,.75);
    k.beam(S.bronze,[-.35,3.2,.1],[.43,3.1,.32],.115);
    for(let i=-3;i<=3;i++)k.box(S.ink,i*1.35,1.5,-2.8,1.25,3,.3);
  },16),
  S.site("museumHabibie","Museum B.J. Habibie Parepare",119.621152,-4.012522,-0.03,28,14,12,44,k=>{
    S.hall(k,0,0,26,12,0,6,S.white,S.red,7);
    S.gable(k,0,5,6,9,8,5,S.cream,S.red);
    for(const s of S.sides)k.box(S.white,s*3.7,3,8,.5,6,.5);
    S.stairs(k,0,8,6,1,4);
  },30),
  S.site("geloraHabibie","Stadion Gelora B.J. Habibie",119.645749,-4.036611,-1.56,212,129,22,335,k=>{
    S.stadium(k,210,128,22,S.red,.72,true);
  },47),
  S.site("terapungHabibie","Masjid Terapung B.J. Habibie",119.625135,-4.03727,-0.34,23,22,27,64,k=>{
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)S.circle(k,S.slate,1,1,2,i*5,j*5);
    S.arcade(k,19,19,8,S.cream);
    S.cupola(k,0,0,9,15,8,S.green);
    for(const s of S.sides)S.minaret(k,s*10,10,27,S.gold,3);
    for(let i=0;i<20;i++){
      const a=i*Math.PI/10;
      k.beam(i%2?S.gold:S.ink,[7.5*Math.sin(a),11,7.5*Math.cos(a)],[5.5*Math.sin(a+.16),16.6,5.5*Math.cos(a+.16)],.22);
    }
  },30)
];
