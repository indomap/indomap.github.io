import {roof,wood,white,slate,gold} from './province-kit.js';

export const stone=0x847565,cream=0xe9d9b2;

export function wall(k,x,z,u,v,h,d){
  const f=k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x)),w=Math.hypot(u-x,v-z);
  f(stone,0,h/2,0,w,h,d);
  f(cream,0,h,0,w,.55,d);
  if(k.detail)for(let i=2;i<w;i+=4){
    for(const s of [-1,1]){
      f(stone,i-w/2,h+.5,s*(d/2-.45),2,1,.9);
      f(slate,i-w/2,h*.65,s*d/2,.52,1.25,.16);
    }
  }
}

export function gallery(k,x,z,w,d,a,c){
  const f=k.frame(x,z,a);
  f(wood,0,2,0,w,.45,d);
  f(cream,0,5,0,w-3,5.6,d-3);
  for(let i=-4;i<=4;i++)for(const s of [-1,1]){
    f(wood,i*w/9,4,s*(d/2-.6),.4,8,.4);
    f(slate,i*(w-4)/9,5,s*(d/2-1.5),w/15,2.6,.2);
    f(i%2?gold:c,i*w/9,3,s*(d/2-.3),w/10,1,.2);
  }
  k.shape(roof,c,x,10,z,w+3,5,d+3,a);
}

export function church(k,w,d,h,c,paint){
  k.box(paint,0,5,0,w,10,d);
  k.box(paint,0,4,-d*.2,w*1.65,8,d*.32);
  k.shape(roof,c,0,14.5,0,w+3,9,d+2);
  k.shape(roof,c,0,11.5,-d*.2,w*1.72,7,d*.37);
  const z=d/2-3;
  k.box(paint,0,h*.35,z,7,h*.7,8);
  k.shape(roof,c,0,h*.79,z,8,h*.2,9);
  k.box(wood,0,h*.91,z,.34,h*.18,.34);
  k.box(wood,0,h*.95,z,2.3,.32,.34);
  k.box(wood,0,2.4,z+4,4,4.8,.4);
  for(const s of [-1,1]){
    for(let j=0;j<6;j++){
      const x=s*w/2,t=(j-2)*d/7;
      k.box(slate,x,5,t,.24,5,1.9);
      k.box(white,x,5,t,.3,5,.13);
    }
    for(let i=0;i<3;i++)k.box(slate,i*1.7-1.7,h*.57,z+s*4,.75,3,.2);
  }
}
