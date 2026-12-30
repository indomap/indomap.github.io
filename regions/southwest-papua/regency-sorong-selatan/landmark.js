import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("klasisTeminabuan","Kantor Klasis GKI Teminabuan",132.012464,-1.438565,0,31,21,12,49,k=>{
    N.hall(k,0,-2,27,13,0,6,N.cream,N.red,7);
    N.gable(k,0,6,5,8,6,4,N.white,N.red);
    N.cross(k,0,10,8,3,N.slate);
    for(const s of N.sides)k.box(N.white,s*3,2.5,8,.5,5,.5);
  },32)
];
