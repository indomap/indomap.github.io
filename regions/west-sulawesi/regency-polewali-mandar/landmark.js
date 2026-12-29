import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("mengga","Stadion S. Mengga",119.309693,-3.404066,1.26,202,117,18,319,k=>{
    S.stadium(k,199,116,18,S.green,.56,true);
  },48),
  S.site("mandarCenter","Mandar Convention Center",119.318285,-3.413935,1.07,91,63,22,144,k=>{
    S.hall(k,0,0,86,48,0,10,S.cream,null,13);
    S.gable(k,0,0,10,89,54,11,S.cream,S.red);
    S.tier(k,0,25,8,52,13,4,S.red,S.gold);
    for(let i=-5;i<=5;i++)k.box(S.white,i*5,4,30,.7,8,.7);
    S.stairs(k,0,30,24,1.4,5);
  },30)
];
