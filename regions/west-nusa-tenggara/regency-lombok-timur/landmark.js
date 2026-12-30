import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("tuguSelong","Tugu Selong",116.539938,-8.651424,0,46,46,18,73,k=>{
    N.circle(k,0x84935d,.2,44,.38);
    for(const a of [0,Math.PI/2])k.frame(0,0,a)(N.sand,0,.42,0,44,.16,4);
    for(let i=0;i<4;i++)N.circle(k,N.white,.63+i*.45,16-i*2,.46);
    k.box(N.slate,0,4.5,0,6,5,6);
    for(const s of N.sides){
      k.box(N.gold,0,4.5,s*3,3,3,.3);
      k.box(N.gold,s*3,4.5,0,.3,3,3);
    }
    k.box(N.white,0,11.5,0,2.5,9,2.5);
    k.shape(N.cone,N.gold,0,17,0,3,2,3);
  },30)
];
