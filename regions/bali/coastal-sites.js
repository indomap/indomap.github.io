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
    const x=-366+j*5,z=-92-28*Math.cos(j*.067),h=18+6*Math.sin(j*.16)+2*Math.sin(j*3);
    const base=m.next;
    for(const [dy,dz,c] of [[0,16,0x736859],[.46,13,0xbba98d],[.52,9,0xa89373],[1,3,0xc2b496],[1,-14,0x60783c],[0,-25,0x687c41]]){
      m.c.setHex(c);
      m.vertex(x,h*dy,z+dz+2*Math.sin(j*1.7));
    }
    if(j)for(let i=0;i<5;i++)m.indices.push(last+i,base+i,base+i+1,last+i,base+i+1,last+i+1);
    last=base;
    if(j%3)k.shape(leaf,j%2?0x507539:0x678641,x,h,z-6,14,6+j%5,21);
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
    const rock=new THREE.CylinderGeometry(r*.17,r,h+5,9,4);
    const p=rock.attributes.position;
    for(let i=0;i<p.count;i++){
      const t=p.getY(i)/(h+5),scale=1+.18*Math.sin(t*10+p.getZ(i)*.45);
      p.setX(i,p.getX(i)*scale+t*r*.42);
      p.setZ(i,p.getZ(i)*scale);
    }
    rock.computeVertexNormals();
    k.shape(rock,0xb1a590,x,(h-5)/2,z,1,1,1);
    rock.dispose();
    k.shape(leaf,0x547332,x+r*.21,h-3,z,r*.77,6,r*.77);
  }
  bale(k,0,-107,7,5,0,thatch);
}
export function broken(k){
  // The natural opening cuts through the south rim of the lagoon.
  const m=k.m;
  for(let i=0;i<24;i++){
    const x=-32+i*64/24,u=x+64/24;
    const soffit=a=>-25+17*Math.sqrt(Math.max(0,1-(a/23)**2));
    for(const z of [45,82]){
      const j=m.next;
      m.c.setHex(i%3?0x827461:0x938674);
      for(const a of [x,u])for(const y of [soffit(a),.5])m.vertex(a,y,z);
      if(z===45)m.indices.push(j,j+1,j+2,j+2,j+1,j+3);
      else m.indices.push(j,j+2,j+1,j+2,j+3,j+1);
    }
    const j=m.next;
    for(const a of [x,u])for(const z of [45,82])m.vertex(a,soffit(a),z);
    m.indices.push(j,j+2,j+1,j+1,j+2,j+3);
    k.box(0x648339,(x+u)/2,.45,63.5,2.75,.8,37);
  }
  for(let i=0;i<40;i++){
    const a=i*Math.PI/20+.065*Math.sin(i*3);
    k.shape(leaf,0x698038,(64+i%13)*Math.sin(a),1,(63+i%9)*Math.cos(a),9+i%7,3+i%5,12);
  }
}
