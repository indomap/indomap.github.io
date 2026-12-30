import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("ubrub","Bandar Udara Ubrub",140.884408,-3.675711,3.14,597,78,10,943,k=>{
    k.box(0x869455,0,.22,0,597,.38,34);
    k.box(0x79776a,0,.46,0,577,.2,19);
    k.box(0x87867f,-86,.35,18,49,.4,23);
    N.hall(k,-86,32,27,10,0,6,N.white,N.sea,7);
    for(const s of N.sides)for(const z of [-6,-3,0,3,6])k.box(N.white,s*275.5,.61,z,12,.07,1.3);
  },54)
];
