import * as THREE from 'three';
import { site, hall, red, circle, cone, white, slate, ink, glass } from '../../sumatra-architecture.js';

const mound=new THREE.SphereGeometry(.5,14,5,0,Math.PI*2,0,Math.PI/2);
const rock=new THREE.SphereGeometry(.5,7,3,0,Math.PI*2,0,Math.PI/2);

export const sites=[
  site("lengkuas","Mercusuar Pulau Lengkuas",107.62091,-2.53728,0,172,136,62,154,k=>{
    // The small island falls below the resolution of the regional coastline.
    k.shape(mound,0xe8d19e,2,-.5,0,171,4,126,.26);
    k.shape(mound,0x77974c,5,.34,0,143,3,100,.26);
    for(let i=0;i<55;i++){
      const a=i*2.4,r=1+.12*Math.sin(5*a);
      k.shape(k.detail?mound:rock,0xb9ae99,74*r*Math.sin(a),-.35,53*r*Math.cos(a),9+i%8,4+i%9,8+i%6,a);
      if(i%5&&(k.detail||i%2))k.tree(54*Math.sin(a),33*Math.cos(a),8+i%9);
    }
    for(const x of [-25,25])hall(k,x,-11,19,9,1.6,4,white,red,5);
    for(let i=0;i<15;i++){
      const d=9-i*.26;
      circle(k,white,i*3.6+1.8,d,3.61);
      circle(k,0xc3c7c3,i*3.6,d+.2,.18);
      k.box(ink,0,i*3.6+2,d/2,.75,1.4,.16);
    }
    circle(k,ink,54,9,1);
    circle(k,glass,56.5,4,4);
    for(let i=0;i<20;i++)circle(k,ink,55.2,.13,1.6,4*Math.sin(i*.314),4*Math.cos(i*.314));
    k.shape(cone,slate,0,60,0,6,3,6);
  },18)
];
