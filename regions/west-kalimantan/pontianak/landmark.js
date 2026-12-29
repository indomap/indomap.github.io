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
    outline:[[-24,-10,24,-10,24,14,-24,14]]}
];
