import * as K from '../../borneo-kit.js';
export const sites=[
  K.site("mujahidinNunukan","Masjid Agung Al Mujahidin Nunukan",117.652715,4.142013,-0.16,50,32,35,89,k=>{
    K.arcade(k,43,28,12,0x876099);
    K.cupola(k,0,0,13,20,11,K.green);
    K.minaret(k,21,13,35,K.green,5);
    for(const s of K.sides)k.box(0xe48837,0,10,s*14,44,.8,2.3);
  },30)
];
