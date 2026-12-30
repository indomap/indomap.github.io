import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("benaNgada","Kampung Adat Bena",120.986082,-8.877165,-0.28,56,110,13,174,k=>{
    for(const s of N.sides)for(let i=-4;i<=4;i++){
      const x=s*(17+i*.65),z=i*12;
      k.box(N.wood,x,2,z,9,4,9);
      N.gable(k,x,z,4,12,11,8,N.straw,N.palm);
      k.box(N.ink,x-s*4.5,2,z,.2,2.6,2);
    }
    for(let i=-2;i<=2;i++){
      const z=i*18;
      k.box(N.wood,-3,2.5,z,.55,5,.55);
      k.shape(N.cone,N.straw,-3,6,z,6,4,6);
      k.box(N.wood,3,1.5,z,3,3,3);
      N.gable(k,3,z,3,5,4,4,N.straw,N.palm);
    }
  },48),
  N.site("lebijaga","Stadion Lebijaga",120.972564,-8.784453,-0.12,188,115,14,297,k=>{
    N.stadium(k,183,113,14,N.red,.56,false);
  },30)
];
