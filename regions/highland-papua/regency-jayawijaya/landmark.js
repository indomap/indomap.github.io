import * as N from '../../eastern-sites.js';
import * as THREE from 'three';
import { circle, white, gold, wood } from '../../province-kit.js';
import { stone, cream } from '../../eastern-architecture.js';

const thatch=new THREE.SphereGeometry(.5,24,8,0,2*Math.PI,0,Math.PI/2);
export const sites=[
  {id:'honaiJiwika',name:'Kampung Honai Jiwika',lon:138.9462252,lat:-3.9637152,h:8,zoom:75,pitch:35,
    outline:[[-24,-21.5,24,-21.5,24,21.5,-24,21.5]],draw:k=>{
      for(const [x,z,d] of [[-13,-9,11],[0,-12,13],[13,-6,10],[-13,6,10],[12,7,9]]){
        circle(k,wood,1.5,d*.78,3,x,z);
        k.shape(thatch,0xab7a42,x,2.4,z,d,10,d);
        circle(k,0x78502f,2.35,d,.28,x,z);
        if(k.detail)for(let i=0;i<55;i++){
          const a=i*2*Math.PI/55;
          k.beam(i%2?0xbd8b4a:0x956234,
            [x+Math.sin(a)*d*.48,3.9,z+Math.cos(a)*d*.48],
            [x+Math.sin(a)*d*.51,2.04+.18*Math.cos(7*a),z+Math.cos(a)*d*.51],.11);
        }
        const door=k.frame(x,z,Math.atan2(-x,-z));
        door(0x31201b,0,1,d*.39,1.4,2,.3);
        if(k.detail)for(let j=0;j<32;j++){
          const a=j*Math.PI/16;
          k.box(0x966539,x+Math.sin(a)*d*.39,1.4,z+Math.cos(a)*d*.39,.18,2.8,.18);
        }
      }
      for(let i=-20;i<=20;i++)for(const s of [-1,1]){
        if(s<0||Math.abs(i)>2)k.box(wood,i,1,s*20,.44,2+.2*Math.sin(i),.44);
        k.box(wood,s*21,1,i,.44,2,.44);
      }
    }},
  {id:'wioSilimo',name:'Salib Wio Silimo',lon:138.9426746,lat:-4.0979476,h:17,zoom:47,pitch:22,angle:0.43633,
    outline:[[-12.5,-7.5,12.5,-7.5,12.5,7.5,-12.5,7.5]],draw:k=>{
      for(let i=0;i<5;i++)k.box(i%2?cream:stone,0,i*.6+.3,0,12-i*1.4,.6,8-i);
      k.box(white,0,10,0,1.4,14,1.4);
      k.box(white,0,12,0,10,1.4,1.4);
      k.box(gold,0,12,.76,1,.95,.2);
      for(const s of [-1,1])k.tree(9*s,0,5);
    }},
  N.site("stadionWamena","Stadion Pendidikan Wamena",138.94833,-4.099471,0.45,155,129,15,245,k=>{
    N.stadium(k,155,129,15,N.red,0.48,false);
  },49),
  N.site("baiturWamena","Masjid Baiturrahman Wamena",138.941827,-4.099479,-0.45,37,37,26,62,k=>{
    N.mosque(k,37,26,N.green,N.green,1);
  },32),
  N.site("ninom","Gereja Katolik Yesus Ninom Welago",138.923109,-4.100205,-2.621,18,40,20,63,k=>{
    N.church(k,15,32,20,N.white,N.sea,false);
  },32)
];
