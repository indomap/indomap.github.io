import * as K from '../../borneo-kit.js';
export const sites=[
  K.site("istanaKuning","Istana Kuning",111.632565,-2.675907,-1.06,56,37,16,86,k=>{
    K.court(k,54,36,K.wood,K.iron,false);
    K.tier(k,0,-6,11,24,20,5,K.iron,K.wood);
    for(const s of K.sides)K.tier(k,s*19,0,9,14,21,4,K.iron,K.wood);
  },30),
  K.site("mangkubumi","Istana Mangkubumi",111.635741,-2.677734,-1.14,25,22,15,38,k=>{
    K.stilt(k,0,0,23,17,5.5,K.wood,K.iron,3);
    K.tier(k,0,0,10,14,14,5,K.iron,K.wood);
    K.stairs(k,0,10,4,3,10);
    for(const s of K.sides)k.box(K.gold,2*s,5,8.8,.4,4,.4);
    k.box(K.green,0,7,9,5,.5,.5);
    k.box(K.red,0,7.5,9,6,.4,.5);
  },30)
];
