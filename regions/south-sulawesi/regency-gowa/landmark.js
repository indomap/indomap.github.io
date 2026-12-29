import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("ballaLompoa","Museum Balla Lompoa",119.45278,-5.206719,-0.44,24,42,17,66,k=>{
    S.stilt(k,0,0,20,30,5,S.teak,S.wood,3);
    S.gable(k,0,0,8,23,35,8,S.wood,S.teak);
    for(let i=0;i<5;i++)k.box(S.gold,0,8+i*1.4,17.25,21-i*3.6,.15,.2);
    S.stairs(k,0,17,5,3,11);
    S.gable(k,0,19,6,7,10,3,S.teak,S.teak);
    for(const s of S.sides)k.box(S.wood,s*3,3,23,.5,6,.5);
  },26)
];
