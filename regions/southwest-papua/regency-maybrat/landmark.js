import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("mbohibiah","Jembatan Mbohibiah",132.306942,-1.243769,0.02,32,13,5,51,k=>{
    k.box(N.slate,0,3,0,31,.8,10);
    for(const s of N.sides){
      for(const x of [-12,-4,4,12]){
        k.box(N.stone,x,1.5,s*4,.6,3,.6);
        k.beam(N.stone,[x,0,s*4],[x,3,-s*4],.23);
      }
      for(let i=-7;i<=7;i++)k.box(N.red,i*2,4,s*4.9,.16,1.6,.16);
      k.box(N.white,0,4.7,s*4.9,31,.22,.22);
    }
  },32)
];
