import * as THREE from 'three';
import { site, hall, red, circle, cone, white, slate, ink, glass } from '../../sumatra-architecture.js';

import { granite,palm,boat,jetty } from '../../island-kit.js';
const mound=new THREE.SphereGeometry(.5,36,6,0,Math.PI*2,0,Math.PI/2);
const edge=mound.attributes.position;
for(let i=0;i<edge.count;i++){
  const a=Math.atan2(edge.getZ(i),edge.getX(i)),r=1+.09*Math.sin(3*a)+.065*Math.sin(7*a+1);
  edge.setX(i,edge.getX(i)*r);
  edge.setZ(i,edge.getZ(i)*r);
}
mound.computeVertexNormals();

export const sites=[
  {id:'smPantaiTanjungTinggi',name:'Pantai Tanjung Tinggi',lon:107.71385,lat:-2.55108,h:21,zoom:294,bearing:196,pitch:21,
    outline:[[-167,-100,167,-100,167,100,-167,100]],draw:k=>{
      // Two granite headlands framing the small sandy cove.
      for(const [cx,cz,r] of [[-102,-24,36],[-114,29,22],[88,-42,39],[129,-78,22],[-24,-35,11]]){
        for(let i=0;i<(k.detail?36:19);i++){
          const a=i*2.4+.32*Math.sin(cx+i),t=Math.sqrt(i/36);
          const w=(6+(1-t)*18)*(1+.35*Math.sin(i*7+cz));
          granite(k,cx+r*t*Math.sin(a),cz+r*t*Math.cos(a),w,4+(1-t)*(12+4*Math.cos(i)),w*(.6+.26*Math.cos(i)),a);
        }
      }
      for(let i=0;i<18;i++)palm(k,i*10-85,59+7*Math.sin(i),10+i%5);
      for(let j=0;j<6;j++)k.building(j*16-46,74,11,7,4,white,red);
      boat(k,35,-25,.5,0x258394);
    }},
  site("lengkuas","Mercusuar Pulau Lengkuas",107.62091,-2.53728,0,244,176,62,232,k=>{
    // The small island falls below the resolution of the regional coastline.
    k.shape(mound,0xe8d19e,2,-.5,0,171,4,126,.26);
    k.shape(mound,0x77974c,5,.34,0,143,3,100,.26);
    for(const [x,z,r] of [[-68,24,32],[53,-43,29],[86,6,24],[-29,-51,15],[59,47,21],[-92,-17,14]]){
      for(let i=0;i<(k.detail?19:11);i++){
        const a=i*2.4,t=Math.sqrt(i/19);
        granite(k,x+r*t*Math.sin(a),z+r*t*Math.cos(a),21-t*10,14-t*9,15-t*6,a);
      }
    }
    for(let i=0;i<25;i++)palm(k,52*Math.sin(i*2.4),32*Math.cos(i*2.4),10+i%7);
    for(let i=0;i<(k.detail?65:18);i++){
      const a=i*2.4,r=Math.sqrt((i+1)/(k.detail?65:18));
      k.tree(-8+49*r*Math.cos(a),-24+17*r*Math.sin(a),9+i%9);
    }
    jetty(k,-10,40,-18,84,0);
    boat(k,-26,81,.2,0x326faa);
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
