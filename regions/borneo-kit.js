import * as THREE from 'three';
import { longhouse, gold, white, wood, roof, red, slate, green, circle, cupola, minaret, arcade, globe, cone } from './kalimantan.js';
import { site, hall, sides, stairs, ink } from './sumatra-architecture.js';

export { site, hall, sides, stairs, ink, gold, white, wood, roof, red, slate, green, circle, cupola, minaret, arcade, globe, cone };
export const yellow=0xf4cf49,iron=0x493732,blue=0x3283b6;

export function tier(k,x,z,y,w,d,h,color,edge){
  k.box(edge,x,y,z,w,.38,d);
  k.shape(roof,color,x,y+h/2,z,w,h,d);
}

export function stilt(k,x,z,w,d,h,color,tiles,base=2){
  for(let i=0;i<=6;i++)for(const side of sides)
    k.box(wood,x+(i/6-.5)*(w-1),base/2,z+side*(d/2-.6),.44,base,.44);
  hall(k,x,z,w,d,base,h,color,tiles,Math.max(3,Math.round(w/4)));
  for(let i=0;i<=6;i++)k.box(color,x+(i/6-.5)*w,base+h/2,z+d/2+1.7,.35,h,.35);
  k.box(color,x,base,z+d/2+1,w+1,.45,2.7);
  k.box(tiles,x,base+h,z+d/2+1,w+1,.48,3.3);
  k.box(gold,x,base+1,z+d/2+1.7,w,.22,.18);
}

export function court(k,w,d,color,tiles,gate){
  stilt(k,0,-d*.16,w*.48,d*.63,6,color,tiles);
  for(const s of sides)stilt(k,s*w*.36,0,w*.25,d*.67,4.3,color,tiles);
  stilt(k,0,d*.26,w*.27,d*.31,4.6,color,tiles);
  stairs(k,0,d*.42+2,5,2,7);
  if(gate){
    for(const s of sides)k.box(color,s*3,2.5,d*.5+7,1,5,2);
    tier(k,0,d*.5+7,5,10,6,3,tiles,gold);
  }
}

export function hornbill(k,x,y,z,s){
  k.shape(globe,ink,x,y,z,1.4,1.6,3.1);
  k.shape(globe,white,x,y+.95,z+s,1,1.25,1.2);
  k.beam(gold,[x,y+1,z+s],[x,y+1.36,z+2.7*s],.28);
  k.beam(white,[x,y,z-s],[x,y-.8,z-3*s],.38);
}

export function lamin(k,w,d,tiles,birds){
  longhouse(k,w,d,tiles);
  const n=Math.ceil(w/4);
  for(let i=0;i<n;i++){
    const x=w*((i+.5)/n-.5),z=d/2+.1;
    k.box(ink,x,3.7,z,w/n,1.7,.24);
    for(const s of sides){
      k.beam(gold,[x,4.4,z+.15],[x+s*w/n*.43,3,z+.15],.12);
      if(k.detail)k.beam(red,[x,3,z+.15],[x+s*w/n*.43,4.4,z+.15],.1);
    }
  }
  for(let i=0;i<birds;i++){
    const x=w*((i+.5)/birds-.5),z=d/2+5;
    k.box(iron,x,6,z,.9,12,.9);
    for(let j=0;j<4;j++)k.box(j%2?gold:red,x,8+j,z,1,.54,1);
    k.box(gold,x,12,z,2.8,.4,2.8);
    hornbill(k,x,13,z,1);
  }
}

export function tajug(k,w,d,count,color,tiles){
  stilt(k,0,0,w-6,d-6,4.8,color,tiles,1.3);
  for(let i=0;i<count;i++){
    const ratio=1-i*.76/(count-1),y=6+i*4.2;
    if(i)k.box(color,0,y-1,0,w*ratio-2,2.3,d*ratio-2);
    tier(k,0,0,y,w*ratio,d*ratio,i===count-1?6:8,tiles,color);
  }
  const top=12+(count-1)*4.2;
  k.shape(cone,gold,0,top+.75,0,1.1,2.5,1.1);
  stairs(k,0,d/2-1,5,1.4,5);
}

// Join adjacent oval sections exactly so the roof stays smooth at either scale.
export function stadium(k,w,d,h,seats,cover,track){
  const n=k.detail?96:48,m=k.m;
  function ring(rx,rz,y,height,depth,color,limit=1,dz=depth){
    m.c.setHex(color);
    const point=(i,s,t)=>{
      const a=i*2*Math.PI/n;
      return [Math.sin(a)*(rx+s*depth/2),y+t*height/2,Math.cos(a)*(rz+s*dz/2)];
    };
    function quad(a,b,c,d){
      const i=m.next;
      for(const p of [a,b,c,d])m.vertex(...p);
      m.indices.push(i,i+1,i+2,i,i+2,i+3);
    }
    for(let j=0;j<n;j++){
      if(Math.abs(Math.sin((j+.5)*2*Math.PI/n))>limit)continue;
      const p=i=>[point(i,1,-1),point(i,1,1),point(i,-1,1),point(i,-1,-1)];
      const left=p(j),right=p(j+1);
      for(let i=0;i<4;i++){
        const next=(i+1)%4;
        quad(left[i],right[i],right[next],left[next]);
      }
      if(limit<1){
        if(Math.abs(Math.sin((j-.5)*2*Math.PI/n))>limit)quad(...left);
        if(Math.abs(Math.sin((j+1.5)*2*Math.PI/n))>limit)quad(...right.reverse());
      }
    }
  }
  const a=w/2,b=d/2;
  if(track)ring(76,50,.25,.3,10,0xab583d);
  k.box(0x458a48,0,.22,0,111,.4,72);
  for(const s of sides){
    k.box(white,0,.45,s*34,105,.06,.21);
    k.box(white,s*52.5,.45,0,.21,.06,68);
    k.box(white,s*36,.45,0,.21,.06,40);
    for(const t of sides)k.box(white,s*44,.45,t*20,16.5,.06,.2);
  }
  k.box(white,0,.45,0,.2,.06,68);
  ring(9,9,.46,.06,.22,white);
  for(let i=0;i<6;i++){
    const dx=(a-(track?81:74))/6,dz=(b-(track?55:50))/6;
    ring(a-dx*(5.5-i),b-dz*(5.5-i),h*(.06+i*.05),h*(.12+i*.1),dx,i===3?white:seats,1,dz);
  }
  ring(a-2,b-2,h*.32,h*.64,3,slate);
  for(let j=0;j<3;j++)ring(a-1,b-1,h*(.15+j*.22),h*.09,3,j===1?seats:white);
  ring(a-2,b-2,h*.81,h*.35,2,white,cover);
  ring(a-9,b-9,h*.96,h*.08,21,white,cover);
  ring(a-19,b-19,h*.95,h*.06,1.5,seats,cover);
}

export function shrine(k,w,d){
  hall(k,0,-2,w-3,d-4,0,6,red,iron,5);
  for(const s of sides){
    for(let i=1;i<=2;i++)k.box(red,s*i*w/5,3,d/2,.66,6,.66);
    for(let j=0;j<2;j++){
      const a=w*(.5-.13*j),y=6+3*j;
      tier(k,0,0,y,a*2,d+3-5*j,3.8,red,gold);
      for(const t of sides)k.beam(gold,[s*a*.7,y,t*(d/2+1-2.5*j)],[s*(a+1),y+1.8,t*(d/2+1-2.5*j)],.22);
    }
    k.shape(globe,red,s*w*.28,5,d/2+1,1.3,1.7,1.3);
    k.beam(gold,[0,12,0],[s*w*.36,12.8,0],.3);
  }
}

export function onion(k,x,z,y,d,paint){
  const profile=[[.39,0],[.49,.16],[.51,.3],[.46,.45],[.32,.6],[.09,.75],[0,.87]];
  const n=k.detail?32:16;
  for(let j=0;j<profile.length-1;j++){
    const [r,b]=profile[j],[t,u]=profile[j+1];
    const shell=new THREE.CylinderGeometry(t,r,u-b,n,1,true);
    k.shape(shell,j===0||j===3?gold:paint,x,y+(u+b)*d/2,z,d,d,d);
    shell.dispose();
    if(k.detail)for(let i=0;i<n;i+=2){
      const a=i*2*Math.PI/n;
      const p=(radius,h)=>[x+Math.sin(a)*radius*d,y+h*d,z+Math.cos(a)*radius*d];
      k.beam(white,p(r,b),p(t,u),.1);
    }
  }
  k.shape(cone,gold,x,y+d*.88,z,1.2,4,1.2);
}
