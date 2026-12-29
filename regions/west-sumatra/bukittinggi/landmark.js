import { site, wood, white, ink, sides, clock, gonjong } from '../../sumatra-architecture.js';

export const sites=[
  site("jamGadang","Jam Gadang",100.369546,-0.305204,-0.59,11,11,29,46,k=>{
    for(let i=0;i<4;i++){
      const w=6.7-i*.36;
      k.box(white,0,3+i*5.6,0,w,5.6,w);
      k.box(0xc2b4a2,0,.55+i*5.6,0,w+.5,.5,w+.5);
      if(i<3)for(const s of sides)for(const t of sides){
        k.box(ink,t*.73,3+i*5.6,s*w/2,.75,2.55,.13);
        k.box(ink,s*w/2,3+i*5.6,t*.73,.13,2.55,.75);
      }
    }
    clock(k,19.8,2.22,2.9,['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']);
    k.box(wood,0,22.7,0,7,.7,7);
    for(const s of sides)gonjong(k,s*1.65,0,23,5,7,4.6);
  },17)
];
