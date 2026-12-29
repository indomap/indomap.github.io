import {wood,gold,slate} from './province-kit.js';
import {skin} from './sumatra-architecture.js';
export * from './province-kit.js';

// Longhouses and their covered verandas stand on rows of timber piles.
export function longhouse(k,w,d,color){
  k.box(wood,0,2.8,0,w,.55,d);
  k.box(0xb47342,0,5.9,-1,w-1,5.7,d-3);
  const n=Math.floor(w/5);
  for(let i=0;i<=n;i++){
    const x=(i/n-.5)*(w-1);
    for(const s of [-1,1])k.box(wood,x,4.6,s*(d/2-.4),.55,9,.55);
    k.box(i===Math.round(n/2)?wood:slate,x,6,d/2-2.45,2.3,3,.25);
    if(k.detail)for(const s of [-1,1])k.beam(gold,[x,8.5,d/2],[x+s*1.9,7.6,d/2],.12);
  }
  for(const s of [-1,1]){
    k.box(gold,0,8.9,s*d/2,w,.4,.4);
    k.beam(color,[0,14,0],[s*(w/2+2),15,0],.43);
  }
  // A long ridge runs above the entire veranda and rises slightly at both ends.
  for(const s of [-1,1]){
    skin(k,color,(u,v)=>{
      const t=(v+1)/2;
      return [u*(w/2+2),8.65+t*(5.35+Math.abs(u)),s*(1-t)*(d/2+2)];
    },2,1);
    skin(k,wood,(u,v)=>{
      const t=(v+1)/2;
      return [s*w/2,8.6+t*6.3,u*(1-t)*d/2];
    },1,1);
  }
  for(let i=0;i<10;i++)k.box(wood,0,.15*(i+1),d/2+5-i*.5,4,.3*(i+1),.58);
}
