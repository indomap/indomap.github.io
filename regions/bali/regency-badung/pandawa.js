import * as THREE from 'three';
import { bale, thatch } from '../architecture.js';

// Metres east and south of the original Pandawa map pin. The control points
// follow the north edge of the descending road in tile bali13434-8596.
const edge=[[-398,132],[-375,134],[-206,60],[-152,42],[-123,24],[-42,-45],[-2,-74],[19,-97],[35,-125],[45,-138],[132,-161],[262,-186]];
const rock=[0x454341,0x393a38,0x515151,0x57544f,0x454444];
const chalk=0xf8f6ec;
const shade=new THREE.ConeGeometry(.5,1,8);
const crown=new THREE.IcosahedronGeometry(.5,0);
const disc=new THREE.CylinderGeometry(.5,.5,1,24).rotateX(Math.PI/2);
const head=new THREE.SphereGeometry(.5,7,5);

function lettering(k){
  const yaw=.705,x=-83,z=-10;
  const f=k.frame(x,z,yaw);
  const point=(u,y,v)=>[x+u*Math.cos(yaw)+v*Math.sin(yaw),y,z-u*Math.sin(yaw)+v*Math.cos(yaw)];
  const strokes={
    P:[[0,0,0,1],[0,1,.6,1],[.6,1,.6,.53],[.6,.53,0,.53]],
    A:[[0,0,.34,1],[.34,1,.68,0],[.14,.39,.54,.39]],
    N:[[0,0,0,1],[0,1,.66,0],[.66,0,.66,1]],
    T:[[0,1,.68,1],[.34,1,.34,0]],I:[[.3,0,.3,1]],
    D:[[0,0,0,1],[0,1,.45,1],[.45,1,.65,.8],[.65,.8,.65,.2],[.65,.2,.45,0],[.45,0,0,0]],
    W:[[0,1,.18,0],[.18,0,.4,.72],[.4,.72,.62,0],[.62,0,.81,1]]
  };
  const name='PANTAI PANDAWA';
  for(const y of [21,24])f(0x353531,0,y,-3,55,.18,.24);
  for(let i=0;i<name.length;i++){
    if(name[i]===' ')continue;
    const u=i*4-27.5;
    f(0x393834,u+1.4,22.5,-4,.2,4,2.3);
    for(const [a,b,c,d] of strokes[name[i]]){
      const angle=Math.atan2(d-b,c-a);
      const bar=new THREE.BoxGeometry(Math.hypot(c-a,d-b)*4+.25,.68,.54).rotateZ(angle);
      k.shape(bar,chalk,...point(u+2*(a+c),20.5+2*(b+d),-2.6),1,1,1,yaw);
      bar.dispose();
    }
  }
  for(const [size,col,v] of [[6.6,chalk,-3],[6,0x387aa0,-2.68],[3.6,0x72b5c9,-2.48]])
    k.shape(disc,col,...point(-33,22.5,v),size,size,.36,yaw);
  f(chalk,-33,22,-2.22,3.6,.38,.18);
  f(chalk,-33,23,-2.22,2.4,.4,.18);
}

function cliff(k,random){
  const m=k.m;
  let prev;
  for(let i=1;i<edge.length;i++){
    const [a,b]=edge[i-1],[c,d]=edge[i],n=Math.ceil(Math.hypot(c-a,d-b)/(k.detail?2.5:8));
    for(let j=i===1?0:1;j<=n;j++){
      const x=a+(c-a)*j/n,z=b+(d-b)*j/n;
      const h=(33+4*Math.sin(x*.058)+random()*2)*Math.min(1,(x+398)/65,(262-x)/52);
      const face=[[0,0],[.34,-1],[.45,-1.6],[.49,-4],[.81,-6],[1,-11],[.82,-24],[0,-39]]
        .map(([y,v])=>[x,h*y,z+v-random()*1.2]);
      if(prev)for(let q=0;q<face.length-1;q++){
        const l=m.next;
        m.c.setHex(q>=5?(q===5?0x577139:0x38542c):rock[Math.floor(random()*5)]);
        for(const p of [prev[q],face[q],prev[q+1],face[q+1]])m.vertex(...p);
        m.indices.push(l,l+1,l+2,l+2,l+1,l+3);
      }
      if(h>15){
        k.shape(crown,random()<.5?0x254b29:0x405f2f,x,h-1,z-12,7+random()*6,3+random()*8,9);
        if(k.detail&&random()<.38)k.shape(crown,0x405f2f,x,h*.49,z-3.6,5,2,3);
      }
      prev=face;
    }
  }
}

function statues(k){
  // Dharmawangsa and Arjuna are marked on the upper road, before the bend.
  for(let i=0;i<6;i++){
    const x=128+13.5*i,z=-224+(x-128)*.14;
    const f=k.frame(x,z,-.14);
    f(rock[i%5],0,7,-4,14,14+i%3,8);
    k.shape(crown,0x38542c,x,14,-4+z,15,5,9);
    f(0x3b3a37,0,5,0,8,10,3);
    f(0xb8b1a0,0,1.2,2,7,2.4,4);
    f(chalk,0,4.5,2,1.8,4.4,1.4);
    k.shape(head,chalk,x,7.3,z+2,1.52,1.9,1.5);
    k.shape(shade,chalk,x,8.4,z+2,1.55,1.5,1.55);
    for(const side of [-1,1])k.beam(chalk,[x+side*.8,6.4,z+2],[x+side*1.6,4.9+i%3,z+2.4],.34);
  }
}

export function pandawa(k){
  let seed=237;
  const random=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
  cliff(k,random);
  lettering(k);
  statues(k);
  // Stop before the drainage channel.
  for(let i=0;i<15;i++){
    const x=-216+i*16,z=58-.295*x;
    if(k.detail)bale(k,x,z-34,12,7,0,i%3?thatch:0x83776c);
    else k.box(thatch,x,3,z-34,12,5,7);
    k.tree(x+6,z-27,6+i%4);
    for(let j=0;j<(k.detail?3:1);j++){
      const u=x+5*j,v=z-5-j*1.5;
      k.box(0x755940,u,1.4,v,.13,2.8,.13);
      k.shape(shade,i%4===0?0x458ab2:chalk,u,2.9,v,4.3,1.1,4.3);
      if(k.detail)for(const s of [-1,1])k.box(0xd6b689,u+s,.42,v+1,.74,.44,2);
    }
  }
}
