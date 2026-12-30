import * as N from '../../eastern-sites.js';
import * as THREE from 'three';
import { circle, white, globe } from '../../province-kit.js';
import { stone, cream } from '../../eastern-architecture.js';
import { stadium } from '../../sulawesi.js';

export const sites=[
  {id:'mansinam',name:'Patung Kristus Mansinam',lon:134.0987823,lat:-0.8944714,h:32,zoom:80,pitch:20,
    outline:[[-26,-26,26,-26,26,26,-26,26]],draw:k=>{
      for(let i=0;i<4;i++)circle(k,i%2?cream:stone,1+i*2,28-i*4,2);
      const robe=new THREE.CylinderGeometry(.5,1,1,16);
      k.shape(robe,white,0,17,0,5,18,4);
      k.shape(globe,white,0,25,0,7,5,5);
      k.shape(globe,white,0,29,0,4,5,4);
      k.shape(globe,0xe0d4bd,0,28.9,-.65,4.7,5.8,4.3);
      k.shape(globe,white,0,28.8,1.9,.62,1.1,.65);
      k.shape(globe,0xeadcc4,0,27.5,1,2.8,2.1,1.9);
      for(let i=-6;i<=6;i++){
        const a=i*.24;
        k.beam(i%2?white:0xe8dec7,[2.6*Math.sin(a),24,2*Math.cos(a)],[4.8*Math.sin(a),8.5,3.9*Math.cos(a)],.34);
      }
      for(const s of [-1,1]){
        k.shape(globe,0xd2c4ac,s*.8,29.3,1.82,.52,.16,.19);
        k.shape(globe,white,s*7.6,22.8,1,3.7,4.4,3.7);
        k.beam(white,[s*2,25,0],[s*8,23,1],1.7);
        k.beam(white,[s*8,23,1],[s*12,26,3],1.2);
        k.shape(globe,white,s*12,26,3,1.9,3,1.9);
      }
      for(let i=0;i<12;i++)k.tree(19*Math.sin(i*.524),19*Math.cos(i*.524),8);
    }},
  {id:'sanggeng',name:'Stadion Sanggeng',lon:134.0615763,lat:-0.8675738,h:28,zoom:284,pitch:45,
    outline:[[-76,-95,76,-95,76,95,-76,95]],draw:k=>{
      stadium(k,0x497bad,0xd54a35);
    }},
  N.site("gubernurPapuaBarat","Kantor Gubernur Papua Barat",134.030462,-0.918288,0,158,170,32,269,k=>{
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4,f=k.frame(0,0,a),r=i%2?70:i%4?75:82;
      f(N.cream,0,9,r/2,19,18,r);
      f(N.red,0,18,r/2,21,1,r+2);
      for(const s of N.sides)for(let j=0;j<8;j++)for(const y of [3,9,15])
        f(N.ink,s*9.5,y,r-4-j*5,.35,3,3);
    }
    N.circle(k,N.white,11,65,22);
    k.shape(N.cone,N.red,0,27,0,72,10,72);
  },52),
  N.site("maranathaManokwari","Gereja GKI Maranatha Manokwari",134.075975,-0.864901,-1.261,25,51,27,81,k=>{
    N.church(k,22,43,27,N.white,N.red,false);
  },32),
  N.site("marampa","Pelabuhan Marampa",134.039749,-0.904828,1.5,85,36,12,134,k=>{
    N.pier(k,85,36,N.red,false);
  },41)
];
