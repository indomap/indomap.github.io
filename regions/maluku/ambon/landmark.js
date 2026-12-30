import { bridge, deck } from './bridge.js';
import * as N from '../../eastern-sites.js';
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
    }},
  {...N.site("merahPutihAmbon","Jembatan Merah Putih",128.197689,-3.662907,0,188,1442,91,580,k=>{
    bridge(k);
  },24),outline:[deck],bearing:107},
  N.site("pattimuraAmbon","Patung Pattimura",128.183165,-3.693089,0,11,11,13,31,k=>{
    N.plinth(k,7,4,N.slate);
    N.figure(k,0,4,0,6,N.bronze,true);
    N.circle(k,0x4e3023,9.63,1.1,.29);
    N.circle(k,0x543527,6.93,1.36,.4);
    for(const s of N.sides)k.box(N.bronze,s*.53,4.2,.22,.6,.4,1);
    k.beam(N.slate,[1.08,10.48,.96],[2.8,12.9,.8],.18);
    k.box(N.bronze,-1.1,6.5,1.2,1.4,4,.38);
    for(let i=0;i<5;i++)k.box(N.gold,-1.1,5.2+i*.65,1.42,.4,.29,.12);
  },30),
  N.site("marthaAmbon","Patung Martha Christina Tiahahu",128.192222,-3.6875,0,18,18,19,45,k=>{
    N.plinth(k,13,7,N.stone);
    N.figure(k,0,7,0,9,N.bronze,true,true);
    N.circle(k,0x633822,15.46,1.68,.36);
    N.circle(k,0x603522,11.53,2.22,.47);
    k.shape(N.globe,0x543527,0,14.8,-.56,1.7,2.9,1.25);
    k.beam(N.bronze,[1.6,7,1.4],[1.6,18,1.4],.14);
    k.shape(N.cone,N.gold,1.6,18.2,1.4,.6,1.6,.6);
  },30),
  N.site("fatahAmbon","Masjid Raya Al-Fatah Ambon",128.1774154,-3.6967817,-0.15,75,73,42,118,k=>{
    N.mosque(k,70,42,N.white,N.green,2);
    N.stairs(k,0,25,18,1.5,6);
  },30),
  N.site("maranathaAmbon","Gereja Maranatha Ambon",128.183599,-3.693825,1.42,39,43,29,69,k=>{
    N.church(k,29,36,29,N.white,N.red,false);
    for(const s of N.sides)N.hall(k,s*13,-4,10,13,0,7,N.white,N.red,3);
  },30),
  N.site("gubernurMaluku","Kantor Gubernur Maluku",128.182603,-3.694354,0.57,128,44,23,202,k=>{
    for(const y of [0,5,10]){
      N.hall(k,0,-6,83,19,y,5,N.white,y===10?N.red:null,19);
      for(const s of N.sides)N.hall(k,s*50,0,21,35,y,5,N.cream,y===10?N.red:null,5);
    }
    N.gable(k,0,7,15,24,15,7,N.white,N.red);
    for(const x of [-10,-6,6,10])k.box(N.white,x,7.5,12,1,15,1);
  },30)
];
