import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("tuanMa","Kapel Tuan Ma",122.980977,-8.346964,0.35,18,33,15,52,k=>{
    N.hall(k,0,0,14,24,0,7,N.white,null,3);
    N.gable(k,0,0,7,16,27,6,N.white,N.red);
    N.cross(k,0,13.5,13,3,N.slate);
    N.bale(k,0,14,7,4,0,N.red);
  },30)
];
