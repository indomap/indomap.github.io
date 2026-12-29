import { site, globe, red, sides, skin, hall, stairs } from '../../sumatra-architecture.js';

export const sites=[
  site("siger","Menara Siger",105.749798,-5.865348,-0.27,63,36,33,97,k=>{
    hall(k,0,0,48,22,0,11,0xffdf62,null,13);
    for(let i=-4;i<=4;i++){
      const x=i*6.1,h=20-1.9*Math.abs(i);
      for(const s of sides)skin(k,0xffc21b,(u,v)=>[x+u*3.15,12+h*(1-Math.abs(u))**1.35*(v+1)/2,s*(10+v*2)+u*u],10,4);
      k.box(0xffbd29,x,11,0,6.3,3,24);
      for(const s of sides)k.shape(globe,red,x,8,s*11,2,2,.5);
    }
    stairs(k,0,12,15,4,12);
  },20)
];
