import * as K from '../../borneo-kit.js';
import * as THREE from 'three';
import { longhouse, circle,cone,white,slate,gold,red } from '../../kalimantan.js';

const iron=0x29292e;
function equator(k){
  circle(k,0xd8c9ad,.2,27,.4);
  circle(k,white,2.4,17,4.4);
  circle(k,iron,4.6,18,.45);
  k.shape(cone,0x52756e,0,5.8,0,18,2.3,18);
  for(let i=0;i<20;i++){
    const a=i*Math.PI/10;
    k.box(i===0?iron:0x4c6870,8.48*Math.sin(a),2.3,8.48*Math.cos(a),1.55,2.5,.15,a);
  }
  for(const x of [-2.3,2.3])for(const z of [-1.4,1.4]){
    const h=z<0?16:12;
    k.box(iron,x,6+h/2,z,1.25,h,1.25);
    k.box(white,x,6+h,z,1.32,.5,1.32);
  }
  k.box(iron,0,18,0,7,.8,4.4);
  k.box(iron,0,22,-1.4,6,.72,1.35);
  const hoop=new THREE.TorusGeometry(3.15,.25,6,40);
  k.shape(hoop,iron,0,25,-1.4,1,1,1);
  k.shape(hoop,iron,0,25,-1.4,1,1,1,Math.PI/2);
  k.beam(iron,[-6,25,-1.4],[6,25,-1.4],.22);
  for(const s of [-1,1])k.beam(iron,[6,25,-1.4],[4.6,25+s*.85,-1.4],.21);
  k.box(gold,0,18.2,2.25,7.8,1.1,.25);
  k.text('KHATULISTIWA',0,18.2,2.41,6.6);
  for(const s of [-1,1])k.box(red,s*11,.45,0,4,.12,.65);
}
function digulis(k){
  circle(k,0x79954d,.22,26,.44);
  circle(k,slate,.65,15,1);
  circle(k,white,1.35,11,.6);
  for(let i=0;i<11;i++){
    const a=i*Math.PI*2/11,x=2.35*Math.cos(a),z=2.35*Math.sin(a),h=10+(i*7%11)*.88;
    const p=y=>[x*(.65+y*.034),y,z*(.65+y*.034)];
    k.beam(i%2?0xcb952c:gold,p(1.5),p(h),.61);
    for(let j=3;j<h-1;j+=2.4)k.beam(0x81511c,p(j),p(j+.17),.69);
    const [u,,v]=p(h);
    k.shape(cone,red,u,h+1.25,v,1.23,2.65,1.23);
  }
}
export const sites=[
  {id:'tuguEkuator',name:'Tugu Khatulistiwa',alias:['Equator Monument'],lon:109.322151,lat:.000907,h:29,zoom:56,pitch:19,draw:equator,
    outline:[[-9,-9,9,-9,9,9,-9,9]]},
  {id:'digulisPontianak',name:'Tugu Digulis',alias:['Bambu Runcing'],lon:109.349489,lat:-.055343,h:22,zoom:53,draw:digulis,
    outline:[[-6,-6,6,-6,6,6,-6,6]]},
  {id:'betangPontianak',name:'Rumah Betang Pontianak',lon:109.341325,lat:-.047627,angle:1.57,h:17,zoom:82,draw:k=>longhouse(k,46,17,red),
    outline:[[-24,-10,24,-10,24,14,-24,14]]},
  K.site("kadriah","Keraton Kadriah",109.349881,-0.028903,2.39,58,28,15,89,k=>{
    K.stilt(k,0,-3,53,18,6,K.yellow,K.iron);
    K.stilt(k,0,9,19,9,6,K.yellow,K.iron);
    K.tier(k,0,-3,11,23,12,4,K.iron,K.yellow);
    K.stairs(k,0,15,6,2,7);
    for(const s of K.sides)k.box(K.yellow,s*3,2.5,23,1.3,5,1.3);
    K.tier(k,0,23,5,10,4,2,K.iron,K.yellow);
  },30),
  {...K.site("jamiPontianak","Masjid Jami Sultan Syarif Abdurrahman",109.347671,-0.026769,-0.3,38,32,27,69,k=>{
    K.tajug(k,38,32,4,0xdfc693,0x403733);
    for(const s of K.sides){
      k.box(K.wood,0,1,s*14,36,.6,4);
      for(let i=0;i<4;i++){
        const ratio=1-i*.76/3;
        k.box(K.green,0,6.2+i*4.2,s*16*ratio,38*ratio,.4,.33);
      }
      for(const t of K.sides)k.beam(K.white,[t*5,5.7,s*16],[0,8.6,s*16],.28);
      k.box(K.green,0,5.7,s*16,10,.4,.4);
      k.box(K.green,0,2.4,s*15,35,.24,.26);
      for(let j=-7;j<=7;j++){
        k.box(K.wood,j*2.4,.5,s*15,.34,1,.34);
        k.box(K.yellow,j*2.4,3.6,s*15,.28,4.9,.28);
        k.box(K.green,j*2.4,5.7,s*15,.55,.45,.55);
      }
    }
    for(const s of K.sides)for(const t of K.sides)K.tier(k,s*10,t*8,11,5,5,3,K.iron,K.yellow);
  },24),bearing:-46},
  K.site("radakng","Rumah Radakng",109.319142,-0.04687,0.06,139,44,17,214,k=>{
    K.lamin(k,134,30,K.red,6);
  },22),
  K.site("yosefPontianak","Katedral Santo Yosef Pontianak",109.338206,-0.0273,-0.69,62,86,48,132,k=>{
    const sky=0xa1cfdf;
    K.hall(k,0,0,32,75,0,19,sky,K.slate,7);
    K.hall(k,0,-6,57,22,0,20,sky,K.slate,11);
    K.cupola(k,0,-6,22,26,16,K.slate);
    for(const s of K.sides){
      const x=s*18;
      K.hall(k,x,31,10,11,0,31,K.white,null,2);
      K.cupola(k,x,31,31,10,6,K.slate);
      for(let j=0;j<9;j++)k.box(K.white,s*16,9,j*8-32,1,18,1.4);
      k.shape(new THREE.CylinderGeometry(2.8,2.8,.35,24).rotateX(Math.PI/2),K.ink,x,26,36.6,1,1,1);
      k.box(K.gold,x,27,36.85,.24,2,.15);
      k.box(K.gold,x+.7,26,36.85,1.5,.24,.15);
    }
    k.box(K.gold,0,44,-6,.65,7,.65);
    k.box(K.gold,0,45,-6,4,.65,.65);
    K.tier(k,0,37,15,23,8,9,K.white,sky);
    for(let i=-3;i<=3;i++)k.box(K.white,i*3,7.5,40,1,15,1);
  },30),
  K.site("museumKalbar","Museum Provinsi Kalimantan Barat",109.3428,-0.048479,-0.88,80,21,16,123,k=>{
    K.hall(k,0,0,76,17,0,6,K.white,K.iron,17);
    K.stilt(k,0,6,19,12,7,K.wood,K.iron,1);
    K.tier(k,0,4,10,19,14,6,K.iron,K.gold);
    K.stairs(k,0,14,9,1,4);
  },30)
];
