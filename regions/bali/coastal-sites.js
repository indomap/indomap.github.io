import * as THREE from 'three';
import { bale, drum, gate, meru, shrine, stone, thatch, ivory } from './architecture.js';

const leaf=new THREE.IcosahedronGeometry(.5,0);
const umbrella=new THREE.ConeGeometry(.5,1,8);
function arena(k,x,z,yaw){
  k.shape(drum,0xbe9262,x,.28,z,24,.54,24);
  const n=k.detail?32:16;
  for(let i=0;i<n;i++){
    const a=yaw+4.3*((i+.5)/n-.5),f=k.frame(x,z,a);
    for(let j=0;j<8;j++){
      const r=12+j*1.1;
      f(j%2?0x907561:0xb49b7d,0,.48+j*.42,-r,r*4.4/n,1,1.2);
    }
  }
}
function trail(k,line){
  for(let i=1;i<line.length;i++){
    const [x,z]=line[i-1],[u,v]=line[i],l=Math.hypot(x-u,z-v);
    const f=k.frame((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x));
    f(0xba9869,0,.38,0,l+.4,.68,2.3);
    for(const s of [-1,1]){
      f(0x78523b,0,1.58,s,l,.14,.15);
      if(k.detail)for(let j=0;j<l;j+=3)f(0x5e4333,j-l/2,.85,s,.16,1.7,.16);
    }
  }
}
export function uluwatu(k){
  k.box(stone,-2,.6,0,57,1.2,21);
  meru(k,-19,-1,3,1.2);
  for(const s of [-1,1]){
    bale(k,4,s*6,9,6,1.2,thatch);
    shrine(k,-10,s*7,8);
    k.box(stone,-2,1.8,s*10,57,1.4,.65);
  }
  gate(k,22,0,9,4,stone);
  trail(k,[[24,0],[42,25],[87,50],[107,92],[100,159],[128,205],[161,219]]);
  arena(k,163,220,-1.15);
  for(let i=0;i<20;i++)k.tree(52+i*5,Math.sin(i*4)*8+Math.max(0,i-9)*13,6+i%6);
}
export function melasti(k){
  arena(k,0,-12,.12);
  gate(k,0,4,13,6,stone);
  for(const s of [-1,1])bale(k,s*23,-9,8,7,0,thatch);
  for(let i=0;i<14;i++){
    const x=-348+i*10;
    k.shape(umbrella,i%3?ivory:0x6dabc5,x,3,27,5,1.3,5);
    k.box(stone,x,1.5,27,.14,3,.14);
    if(i%2===0)k.tree(x,14,7+i%4);
  }
  // A continuous cut with sloping faces and uneven ledges above the road.
  const m=k.m;
  let last;
  for(let j=0;j<=95;j++){
    const x=-366+j*5,z=-92-28*Math.cos(j*.067),h=18+6*Math.sin(j*.16)+1.4*Math.sin(j*.79);
    const base=m.next;
    for(const [dy,dz,c] of [[0,16,0x4c473d],[.28,14,0x8f8069],[.38,13,0x736653],[.4,10,0x514330],[.56,9,0x978873],[.78,8,0x756551],[.82,6,0x544934],[1,3,0x978a77],[1,-14,0x435930],[0,-25,0x556334]]){
      m.c.setHex(c);
      m.vertex(x,h*dy,z+dz+1.4*Math.sin(j*.68+dy*.65));
    }
    if(j)for(let i=0;i<9;i++)m.indices.push(last+i,base+i,base+i+1,last+i,base+i+1,last+i+1);
    last=base;
    if(j%5!==0)k.shape(leaf,j%2?0x314924:0x45572d,x,h-1,z-7+4*Math.sin(j),11+j%9,5+j%7,12+j%12);
  }
}
export function kelingking(k){
  trail(k,[[42,-35],[16,-16],[6,33],[-16,107],[-42,158],[-90,204],[-146,224]]);
  for(let i=0;i<54;i++){
    const x=-218+(i*37)%134,z=212+19*Math.sin(i*5);
    k.shape(leaf,i%2?0x486831:0x68883b,x,4,z,17,10+i%6,17);
  }
  bale(k,39,-33,7,6,0,thatch);
}
export function diamond(k){
  trail(k,[[4,-118],[26,-93],[32,-69],[15,-38],[9,-13],[6,13]]);
  for(const [x,z,h,r] of [[84,86,34,18],[137,32,22,13],[82,148,12,9]]){
    const rock=new THREE.CylinderGeometry(r*.24,r,h+5,12,8);
    const p=rock.attributes.position;
    for(let i=0;i<p.count;i++){
      const t=p.getY(i)/(h+5),scale=1+.18*Math.sin(t*10+p.getZ(i)*.45);
      p.setX(i,p.getX(i)*scale+t*r*.42);
      p.setZ(i,p.getZ(i)*scale);
    }
    rock.computeVertexNormals();
    k.shape(rock,0xb1a590,x,(h-5)/2,z,1,1,1);
    rock.dispose();
    for(let j=0;j<8;j++){
      const a=j*2.4;
      k.shape(leaf,j%2?0x475931:0x677641,x+r*(.21+.23*Math.sin(a)),h-3-j*.53,z+r*.24*Math.cos(a),r*.54,6,r*.5);
    }
  }
  bale(k,0,-107,7,5,0,thatch);
}
export function broken(k){
  // The natural opening cuts through the south rim of the lagoon.
  const m=k.m;
  // Blend into both banks where the narrow channel meets the lagoon.
  const arch=x=>{
    const inner=51-.009*x*x+1.1*Math.sin(x*.61);
    const outer=76+.004*x*x+2*Math.cos(.31*x)+1.3*Math.sin(.79*x);
    const y=-26+18*Math.sqrt(Math.max(0,1-(x/21)**2))+.64*Math.sin(.78*x);
    return [[inner,y],[inner-1,y*.67],[inner+.4,-2],[inner,0],
      [inner+4,.33],[outer-4,.52],[outer,0],[outer+.86,-2],[outer-1,y*.64],[outer,y]];
  };
  const colors=[0x574b41,0x796d5c,0x88775f,0x525538,0x435e2e,0x475f32,0x82735f,0x746757,0x4e4339,0x40372f];
  for(let i=0;i<=32;i++){
    const x=-32+2*i,section=arch(x),start=m.next;
    for(let j=0;j<section.length;j++){
      const [z,y]=section[j];
      m.c.setHex(colors[j]);
      m.vertex(x,y,z);
    }
    if(i)for(let j=0;j<section.length;j++){
      const a=start+j,b=start+(j+1)%section.length,n=section.length;
      m.indices.push(a-n,b-n,a,a,b-n,b);
    }
  }
  for(let i=0;i<40;i++){
    const a=i*Math.PI/20+.26*Math.sin(i*3.8);
    k.shape(leaf,i%3?0x364c25:0x5a592e,(61+i%20)*Math.sin(a),.4,(63+i%16)*Math.cos(a),4+i%11,2+i%6,5+i%10);
  }
}
