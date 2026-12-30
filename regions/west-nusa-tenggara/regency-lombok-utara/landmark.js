import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("bayanBeleq","Masjid Kuno Bayan Beleq",116.427176,-8.266706,-0.43,15,15,10,24,k=>{
    N.terrace(k,0,0,12,12,1);
    N.hall(k,0,0,9,9,1,2,N.straw,null,1);
    N.tier(k,0,0,3,13,13,4,N.palm,N.wood);
    N.tier(k,0,0,5.8,7,7,3.7,N.straw,N.wood);
    k.box(N.wood,0,9.4,0,.33,1.2,.33);
  },30)
];
