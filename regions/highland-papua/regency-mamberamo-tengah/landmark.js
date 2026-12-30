import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("kobakma","Permukiman Kobakma",139.06294210072286,-3.667181982938303,0,104,146,10,231,k=>{
    // Building centres and extents west of OSM node 5587546230.
    for(const [x,z,w,d] of [[33,-17,10,15],[15,-52,13,24],[11,-20,10,13],[39,29,15,14],[42,48,16,15],[13,22,12,12],[-14,-21,11,11],[-23,16,13,16],[-38,-30,13,13],[-16,65,9,19]]){
      N.hall(k,x,z,w-2,d-2,0,w>12?5:3.5,N.cream,x>10?N.red:N.slate,3);
    }
  },47)
];
