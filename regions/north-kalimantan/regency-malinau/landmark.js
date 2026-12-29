import * as K from '../../borneo-kit.js';
export const sites=[
  K.site("malinau","Museum Malinau",116.610126,3.528014,3.1,60,34,17,92,k=>{
    K.lamin(k,54,22,K.iron,0);
    for(const s of K.sides)for(let i=1;i<=5;i++){
      k.box(K.wood,s*i*4,2,15,1,4,1);
      k.shape(K.globe,K.wood,s*i*4,4.4,15,1.5,1.9,1.4);
      k.box(K.gold,s*i*4,4.5,15.7,.8,.21,.1);
    }
  },30),
  K.site("adjangLidem","Lamin Adat Adjang Lidem",116.497776,3.456757,-1.14,41,16,16,63,k=>{
    K.lamin(k,38,14,K.red,0);
  },30)
];
