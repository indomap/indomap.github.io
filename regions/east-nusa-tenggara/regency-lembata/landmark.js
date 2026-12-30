import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("banneux","Gereja Santa Maria Banneux",123.416652,-8.372285,-3.011,40,62,31,98,k=>{
    N.church(k,37,53,31,N.cream,N.red,false);
  },30),
  N.site("pelabuhanLewoleba","Pelabuhan Lewoleba",123.404179,-8.370673,-0.37,60,112,10,177,k=>{
    k.box(0x98958c,0,.9,0,56,1.8,26);
    k.box(0x98958c,0,.9,33,10,1.8,42);
    N.hall(k,0,0,28,13,1.8,4.4,N.white,N.sea,7);
    for(let i=-5;i<=5;i++)N.circle(k,N.ink,2,.8,1,i*5,-12);
  },30)
];
