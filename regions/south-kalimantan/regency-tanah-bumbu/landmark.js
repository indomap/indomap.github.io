import * as K from '../../borneo-kit.js';
import * as THREE from 'three';

const oct=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(Math.PI/8);
const boxGeo=new THREE.BoxGeometry(1,1,1);
const cream=0xf2ecde, wall=0xe9e1cf, gold=0xefc257, glass=0x2e5c72, stone=0xd9d1c0, water=0x3b93ad;

// A box on a circle around the dome, turned to face outwards.
const spin=(k,color,a,r,y,w,h,d,dr=0)=>k.shape(boxGeo,color,Math.sin(a)*(r+dr),y,Math.cos(a)*(r+dr),w,h,d,a);

function masjidAlFalah(k){
  // Broad plaza and octagonal prayer hall; the OSM footprint is a star-shaped plan.
  k.box(stone,0,.3,0,80,.6,80);
  k.box(0xcfc7b6,0,.62,0,82,.06,6);
  k.shape(oct,0xd6cebc,0,1.1,0,55,1.0,55);
  k.shape(oct,wall,0,6.2,0,46,9.2,46);
  k.shape(oct,gold,0,10.55,0,48.4,.24,48.4);
  k.shape(oct,0xf9f5eb,0,11.05,0,49.4,.8,49.4);
  k.shape(oct,wall,0,14.4,0,34,6.2,34);
  k.shape(oct,gold,0,17.15,0,35.6,.24,35.6);
  k.shape(oct,0xf9f5eb,0,17.72,0,37.2,.9,37.2);

  // Rows of tall glazed openings around both storeys.
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4, lower=21.42, upper=15.84;
    spin(k,0xfbf7ee,a,lower,6.7,9.4,6.3,.28);
    spin(k,glass,a,lower,6.7,8.1,5.3,.3,.18);
    spin(k,gold,a,lower,6.7,.24,5.5,.16,.28);
    spin(k,0xfbf7ee,a,upper,14.4,5.8,4.2,.28);
    spin(k,glass,a,upper,14.4,4.8,3.4,.3,.18);
    // Slender corner turrets at the star points of the plan.
    const v=i*Math.PI/4+Math.PI/8;
    spin(k,0xf9f5eb,v,22.6,6.6,1.3,10.4,1.3);
    spin(k,gold,v,22.6,12.0,1.7,.42,1.7);
  }

  // Main portal facing Jalan Raya Kodeco, with steps, lintel and a small sign.
  k.box(gold,0,7.3,22.0,12.8,11.8,2.2);
  k.box(cream,0,7.3,23.12,10.4,10.2,.3);
  k.box(glass,0,6.8,23.3,8.4,8.8,.24);
  k.box(gold,0,12.4,23.25,.3,9.0,.24);
  k.box(gold,0,13.7,23.2,13.8,1.3,2.5);
  k.box(gold,0,15.0,23.2,4.2,1.6,1.8);
  K.stairs(k,0,24.9,11,1.9,5);
  k.text('AL-FALAH',0,9.3,23.5,7);

  // Single golden onion dome on the upper drum.
  K.cupola(k,0,0,18.0,30,16.5,0xf0c154);
  for(let i=0;i<16;i++)spin(k,0x2f5a70,i*Math.PI/8,14.9,20.2,1.7,2.6,.34);

  // Two slender minarets flanking the front of the hall.
  for(const s of [-1,1]){
    K.minaret(k,s*29,20,52,0xd2a64a,6.4);
    K.circle(k,stone,1.05,8.6,.9,s*29,20);
  }

  // Garden courtyard with rows of fish ponds in front of the hall.
  for(const z of [31,37.6]){
    for(const x of [-24,0,24]){
      k.box(0xd8d0bf,x,.8,z,19,.36,5.4);
      k.box(water,x,.99,z,17.4,.06,4.1);
      if(k.detail)for(let j=0;j<5;j++){
        const fx=x+((j*7.3)%13)-6.2, fz=z+Math.sin(j*2.1+x)*1.3;
        k.shape(K.globe,j%2?0xe58a32:0xd96d2c,fx,1.03,fz,.25,.12,.8,j*.8);
      }
    }
  }
  for(const s of [-1,1]){
    for(const z of [-27,-15,-3,9])k.tree(s*37,z,7+Math.abs(z)/9%2);
    for(const z of [24,30,37])k.box(0x5c8a52,s*36,.7,z,4,.3,2.4);
  }
  for(const [x,z] of [[-9,27],[-9,34.5],[9,27],[9,34.5]]){
    k.beam(0x5a6468,[x,0,z],[x,4.4,z],.13);
    k.shape(K.globe,0xfff0c2,x,4.75,z,.6,.72,.6);
  }
}

export const sites=[
  {id:'masjidAlFalah',name:'Masjid Agung Al-Falah Batulicin',alias:['Masjid Agung Al-Falah','Masjid Al-Falah Batulicin'],
    lon:115.99599,lat:-3.40697,angle:-.8,h:53,zoom:215,bearing:-40,pitch:26,draw:masjidAlFalah,
    outline:[[-40,-40,40,-40,40,40,-40,40]]}
];
