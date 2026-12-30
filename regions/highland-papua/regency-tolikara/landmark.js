import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("goyage","Lapangan Terbang Goyage",138.42913,-3.724922,2.98,508,78,10,803,k=>{
    k.box(0x869455,0,.22,0,508,.38,34);
    k.box(0x79776a,0,.46,0,488,.2,19);
    k.box(0x87867f,-86,.35,18,49,.4,23);
    N.hall(k,-86,32,27,10,0,6,N.white,N.red,7);
    for(const s of N.sides)for(const z of [-6,-3,0,3,6])k.box(N.white,s*231.0,.61,z,12,.07,1.3);
  },54)
];
