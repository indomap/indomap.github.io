import * as THREE from 'three';
import { white, gold, red, slate, green, globe } from '../../province-kit.js';
import { gallery } from '../../eastern-architecture.js';

export const sites=[
  {id:'gongAmbon',name:'Gong Perdamaian Dunia',lon:128.1812190,lat:-3.6931215,h:10,zoom:29,pitch:32,
    outline:[[-8,-6.5,8,-6.5,8,6.5,-8,6.5]],draw:k=>{
      const disc=new THREE.CylinderGeometry(.5,.5,1,40).rotateX(Math.PI/2);
      for(let i=0;i<5;i++)k.box(i%2?slate:white,0,.16+i*.3,0,14-i,.32,11-i);
      for(const s of [-1,1]){
        k.box(red,s*4,5,0,.75,7,.75);
        k.box(gold,s*4,8.8,0,1.3,.7,1.3);
        k.beam(slate,[s*2,8,0],[s*1.2,7,0],.09);
      }
      k.box(red,0,8,0,10,.6,.8);
      k.shape(disc,gold,0,5,0,5.6,5.6,.65);
      k.shape(disc,0x87582a,0,5,0,3.5,3.5,.72);
      k.shape(globe,gold,0,5,0,1.6,1.6,1.45);
      for(let i=0;i<32;i++){
        const a=i*Math.PI/16;
        k.box([red,white,green,slate][i%4],2.24*Math.sin(a),5+2.24*Math.cos(a),0,.32,.32,.76);
      }
    }},
  {id:'siwalima',name:'Museum Siwalima',lon:128.1528342,lat:-3.7132470,h:15,zoom:88,pitch:32,
    outline:[[-27.5,-21.5,27.5,-21.5,27.5,21.5,-27.5,21.5]],draw:k=>{
      gallery(k,0,0,40,23,0,red);
      for(let i=0;i<8;i++)k.box(slate,0,.15*i,17-i*.55,7,.32*i+.1,.6);
      for(const s of [-1,1])k.tree(s*20,14,9);
    }}
];
