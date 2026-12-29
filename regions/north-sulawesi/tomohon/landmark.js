import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("alfaOmega","Menara Alfa Omega Tomohon",124.839009,1.325805,0,26,26,46,109,k=>{
    S.circle(k,S.slate,.4,24,.8);
    S.lattice(k,[[0,8],[9,5],[17,3],[25,2],[33,3],[37,5]],S.white);
    for(const y of [10,33,37])S.circle(k,S.red,y,12,1);
    S.tier(k,0,0,37,12,12,4,S.slate,S.white);
    S.cross(k,0,43,0,6);
  },18)
];
