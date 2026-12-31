import {white} from './province-kit.js';

// A football pitch in metres. The running track has parallel straights
// and semicircular ends. Rows can stop at the corners of either stand.
export function pitch(k,track,radius,straight){
  for(const s of [-1,1]){
    k.box(track,0,.19,s*(radius-4),straight*2,.38,8);
    for(let i=1;i<8;i++)k.box(white,0,.4,s*(radius-i),straight*2,.035,.075);
    bend(k,s,straight,0,radius,.38,track);
    bend(k,s,straight,0,radius-8,.44,0x437d3e);
    if(k.detail)for(let i=1;i<8;i++)bend(k,s,straight,radius-i-.075,radius-i,.41,white);
  }
  k.box(0x437d3e,0,.23,0,straight*2,.46,2*(radius-8));
  for(let i=-5;i<=5;i++)k.box(i%2?0x30733b:0x3e8145,i*9.55,.49,0,9.56,.08,68);
  for(const s of [-1,1]){
    k.box(white,0,.63,s*34,105,.09,.26);
    k.box(white,s*52.5,.63,0,.26,.09,68);
    for(const [depth,width] of [[16.5,40.3],[5.5,18.32]]){
      k.box(white,s*(52.5-depth),.63,0,.26,.09,width);
      for(const t of [-1,1])k.box(white,s*(52.5-depth/2),.63,t*width/2,depth,.09,.26);
    }
    for(const t of [-1,1])k.box(white,s*52.5,1.78,t*3.66,.16,2.44,.16);
    k.box(white,s*52.5,3,0,.16,.16,7.5);
  }
  k.box(white,0,.63,0,.26,.09,68);
  bend(k,-1,0,9,9.26,.68,white);
  bend(k,1,0,9,9.26,.68,white);
}

// Top surface and the risers on both sides of a curved row.
export function bend(k,side,x,inner,outer,y,color){
  const m=k.m,n=k.detail?36:18;
  m.c.setHex(color);
  for(let j=0;j<=n;j++){
    const a=(j/n-.5)*Math.PI,b=m.next;
    const point=(r,h)=>m.vertex(side*(x+r*Math.cos(a)),h,side*r*Math.sin(a));
    point(inner,y);point(outer,y);
    if(j)m.indices.push(b-2,b,b+1,b-2,b+1,b-1);
  }
  if(y<1)return;
  for(const r of [inner,outer])for(let j=0;j<=n;j++){
    const a=((r===outer?j:n-j)/n-.5)*Math.PI,b=m.next;
    for(const h of [0,y])m.vertex(side*(x+r*Math.cos(a)),h,side*r*Math.sin(a));
    if(j)m.indices.push(b-2,b-1,b+1,b-2,b+1,b);
  }
}
