import * as THREE from 'three';
import { site, circle, roof, globe, white, slate, red, cream, sides } from '../../sumatra-architecture.js';

export const sites=[
  site("sibeaBea","Patung Yesus Bukit Sibea-bea",98.671947,2.550458,0,44,24,62,105,k=>{
    circle(k,slate,2.5,22,5);
    circle(k,white,7,16,5);
    k.shape(new THREE.CylinderGeometry(.32,.5,1,20),white,0,26,0,16,34,11);
    k.shape(globe,white,0,42,0,13,10,9);
    k.shape(globe,white,0,50,0,7,9,7);
    k.shape(globe,0xddd3c4,0,51,-1,7.4,9,6);
    for(const s of sides){
      k.beam(white,[s*4,42,0],[s*16,46,1],3.2);
      k.beam(white,[s*15,46,1],[s*21,49,2],1.3);
      k.shape(globe,white,s*21,49,2,3,4,2);
      for(let j=0;j<3;j++)k.beam(0xe3dac8,[s*(2+j*2),10,4],[s*j,39,4],.42);
    }
  },18),
  site("teleSamosir","Menara Pandang Tele",98.639828,2.552013,0.3,16,16,22,37,k=>{
    for(let i=0;i<4;i++){
      k.box(white,0,i*4.3,0,10,.6,10);
      k.box(cream,0,i*4.3+2,0,4,4,4);
      for(const s of sides)for(const t of sides)k.box(red,s*4,2+i*4.3,t*4,.4,4.3,.4);
      for(const s of sides)k.box(white,0,i*4.3+1,s*5,10,.25,.25);
    }
    k.shape(roof,red,0,19,0,12,4,12);
  },32)
];
