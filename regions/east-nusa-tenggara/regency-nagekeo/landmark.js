import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("marapokot","Terminal Pelabuhan Marapokot",121.329074,-8.51659,1.58,31,28,12,49,k=>{
    N.gallery(k,30,27,6,N.white,N.sea,7);
    for(const s of N.sides)k.box(N.sea,s*13,3,10,1,6,1);
  },30)
];
