import * as THREE from 'three';
import { roof, wood, white } from './province-kit.js';

const stone=new THREE.DodecahedronGeometry(.5,0);
const rounded=new THREE.SphereGeometry(.5,10,7);
const surface=rounded.attributes.position;
for(let i=0;i<surface.count;i++){
  const x=surface.getX(i),y=surface.getY(i),z=surface.getZ(i);
  const r=1+.12*Math.sin(9*x+3*y)*Math.cos(7*z);
  surface.setXYZ(i,x*r+y*.17,y*r,z*r);
}
rounded.computeVertexNormals();
const frond=new THREE.OctahedronGeometry(.5);
export function granite(k,x,z,w,h,d,a){
  k.shape(k.detail?rounded:stone,[0x928b82,0xafa99c,0xbbb6a9,0x847e74][Math.abs(Math.round(x))%4],x,h*.45,z,w,h,d,a);
}
export function palm(k,x,z,h){
  const tip=[x+Math.sin(x)*1.4,h,z+Math.cos(z)];
  k.beam(wood,[x,0,z],tip,.4);
  for(let i=0;i<7;i++){
    const a=i*2.4+x;
    k.shape(frond,i%2?0x376427:0x668532,tip[0]+2*Math.sin(a),h-.22*(i%3),tip[2]+2*Math.cos(a),1.6,1,5,a);
  }
}
export function boat(k,x,z,a,color){
  const f=k.frame(x,z,a);
  f(white,0,.42,0,7,.92,2);
  for(const s of [-1,1]){
    f(color,0,1,s,7,.48,.25);
    f(wood,0,.96,s*1.9,6,.15,.18);
    f(white,s*3.9,.65,0,1.1,.82,1.4);
    f(wood,s*2,.85,0,.22,.18,4);
  }
  f(color,0,2.25,0,4,.22,2.1);
  for(const i of [-1,1])for(const j of [-1,1])f(wood,i*1.8,1.56,j,.12,1.42,.12);
}
export function jetty(k,x,z,u,v,huts){
  const a=Math.atan2(z-v,u-x),l=Math.hypot(u-x,z-v),f=k.frame(x,z,a);
  f(wood,l/2,1.35,0,l,.42,2.6);
  for(let i=0;i<=l;i+=k.detail?6:16)for(const s of [-1,1])f(wood,i,.6,s,.28,2,.28);
  for(let i=0;i<huts;i++){
    const t=l-6-i*14,b=i%2?8:-8;
    f(wood,t,1.3,b,10,.5,14);
    f(0xd7aa6d,t,3.3,b,8,3.6,8);
    f(0x334d50,t,3.4,b-Math.sign(b)*4,5,2.4,.25);
    for(const side of [-1,1])for(const end of [-1,1])f(wood,t+side*4,.7,b+end*6,.38,1.6,.38);
    k.shape(roof,i%2?0x834934:0xb85a39,x+t*Math.cos(a)+b*Math.sin(a),6.6,z-t*Math.sin(a)+b*Math.cos(a),11,3.5,11,a);
  }
}
