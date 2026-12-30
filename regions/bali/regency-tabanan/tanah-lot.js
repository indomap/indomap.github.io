import * as THREE from 'three';
import { bale, meru, thatch } from '../architecture.js';

const leaf=new THREE.IcosahedronGeometry(.5,0);
const basalt=[0x494541,0x57504a,0x665d51,0x524e49,0x736959];

// Local +z faces northwest. Each contour shares the same angular
// samples, so the undercuts stay open under the projecting upper ledges.
export function seaTemple(k){
  let seed=191;
  const random=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
  const m=k.m;
  function reef(x,z,w,d,layers){
    const count=k.detail?42:14;
    const rim=Array.from({length:count},(_,i)=>{
      const a=i*2*Math.PI/count,r=.95+.09*Math.sin(3*a+x)+random()*(w<5?.28:.12);
      return [w*r*Math.cos(a),d*r*Math.sin(a)];
    });
    let prev;
    for(const [y,scale] of layers){
      const ring=rim.map(([a,b])=>[x+a*scale,y+random()*(w<5?.6:.15),z+b*scale]);
      for(let i=0;i<count;i++){
        const j=(i+1)%count,l=m.next;
        if(prev){
          m.c.setHex(y<-2?0x896039:basalt[Math.floor(random()*basalt.length)]);
          for(const p of [prev[i],ring[i],prev[j],ring[j]])m.vertex(...p);
          m.indices.push(l,l+1,l+2,l+2,l+1,l+3);
        }
      }
      prev=ring;
    }
    m.c.setHex(0x696054);
    for(let i=0;i<count;i++){
      const l=m.next;
      m.vertex(x,layers.at(-1)[0],z);
      m.vertex(...prev[(i+1)%count]);
      m.vertex(...prev[i]);
      m.indices.push(l,l+1,l+2);
    }
  }
  // Wave-cut shelf, ochre tidal lip, then the two courtyards.
  reef(0,-1,19,23,[[-6,.94],[-4.45,1.07],[-3.8,1.03],[-3.55,.93],[-2,.94],[-1.6,.96],[.4,.94],[.9,.99],[1.4,.97],[2.5,.97]]);
  reef(-2,-9,16,9,[[2.2,.94],[3.4,.89],[4,.94],[5.8,.9],[6.4,.96],[7.2,1],[8.2,.97],[9,1]]);
  reef(-9,3,7,5,[[6.8,.88],[7.6,1],[8.3,.95],[9.1,1]]);
  for(const x of [-15,-11,-7,-3]){
    const z=5.4-Math.abs(x+7)*.22;
    reef(x,z,1.2,2,[[2,1.2],[3,1],[4,.8],[6.2,1.05],[7.5,1.6]]);
  }
  reef(-21,5,7,6,[[-6,1.1],[-3,.94],[-2,.96],[-1.7,1]]);
  reef(-29,5,7,5,[[-6,1.1],[-2,.94],[-1.5,1]]);
  for(const [x,z,w] of [[-18,19,4],[-13,23,2],[20,8,4],[20,13,2],[8,23,3],[21,-14,3],[-18,-18,3]])
    reef(x,z,w,w*.74,[[-6,1.2],[-4,1],[-3.3,.54]]);

  // Curve the stair and its stone parapets out around the cliff face.
  for(let i=0;i<=23;i++){
    const t=i/23,x=-1+3.2*Math.sin(Math.PI*t),z=14-14*t,y=2.6+6.4*t;
    const a=Math.atan2(-3.2*Math.PI*Math.cos(Math.PI*t),14),f=k.frame(x,z,a);
    f(0x504942,0,(y+2.3)/2,0,3.15,y-2.3,1.06);
    f(0x978d80,0,y,0,3.15,.25,.97);
    for(const side of [-1,1])f(0x524d46,side*1.65,y+.33,0,.4,1.05,1.04);
  }
  for(let i=0;i<16;i++)k.box(0x877e70,-24+i*.52,-1.58+.27*i,6,.6,.4,3.4);
  k.box(0x68615a,0,8.84,-1.3,4.3,.5,3.4);
  for(const side of [-1,1]){
    for(let i=0;i<6;i++){
      const x=side*(2.3+i*1.88);
      k.box(0x393a36,x,9.5,-1,1.9,.84,.5);
      k.box(0x5a5146,x,10,-1,.3,1.8,.55);
    }
    k.box(0x393a36,side*14,3,-2,.58,1.23,18);
    for(let i=0;i<6;i++)k.box(0x4d4944,side*14,3.47,6-i*3.4,.8,1.58,.8);
  }
  for(const [x,z,w,d] of [[-5,-5,6,5],[5,-5,6.8,6],[9,-11,5,5],[-10,-11,5,5]])
    bale(k,x,z,w,d,9,thatch);
  meru(k,0,-12,3,9);
  for(let i=0;i<12;i++){
    const x=-14+random()*7,z=-9+random()*12,h=3+random()*4;
    k.box(0x524332,x,9+h/2,z,.45,h,.45);
    k.shape(leaf,0x36582e,x,10,z,6,4,5);
    for(let j=0;j<(k.detail?8:2);j++)
      k.shape(leaf,j%2?0x38552c:0x68703c,x+random()*4-2,9+h+random()*1.5,z+random()*3-1.5,4,3,4);
  }
  if(k.detail)for(let i=0;i<70;i++){
    const x=-15+random()*12,z=3+4.65*Math.sqrt(Math.max(0,1-((x+9)/7)**2));
    k.shape(leaf,i%2?0x385d27:0x567530,x,8.8+random(),z,.35+random()*.65,1+random()*5,.8);
  }
}
