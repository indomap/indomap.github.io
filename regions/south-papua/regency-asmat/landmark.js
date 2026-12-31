import { boat } from '../../island-kit.js';
import * as N from '../../eastern-sites.js';
import { wood, red } from '../../province-kit.js';
import { gallery } from '../../eastern-architecture.js';

export const sites=[
  {id:'museumAsmat',name:'Museum Kebudayaan dan Kemajuan Asmat',lon:138.1340109,lat:-5.5403427,h:13,zoom:75,pitch:32,
    outline:[[-23,-23,23,-23,23,23,-23,23]],draw:k=>{
      gallery(k,-8,-6,25,10,-.78,wood);
      gallery(k,9,2,18,10,.14,wood);
      gallery(k,0,10,10,17,0,red);
      for(let j=0;j<7;j++)k.box(wood,0,.16*(j+1),22-j*.55,4,.32*(j+1),.6);
    }},
  // OSM quay axis runs south-west along the east bank, with two shore links.
  {...N.site("agats","Pelabuhan Agats",138.138234,-5.522402,0,90,150,15,212,k=>{
    const quay=k.frame(-5,48,-.18);
    quay(0x847d72,0,1.5,0,11,.9,138);
    for(let i=-11;i<=11;i++){
      for(const s of N.sides)quay(N.ink,4.8*s,.6,i*6,.75,3,.75);
      quay(N.cream,0,2,i*6,11,.14,.23);
      if(i%4===0){
        quay(N.ink,4,5,i*6,.24,6,.24);
        quay(N.white,3.5,8,i*6,1.4,.22,.52);
      }
    }
    for(const [x,z,w] of [[27,5,50],[16,86,59]]){
      k.box(N.stone,x,1.6,z,w,1,5);
      for(const s of N.sides)k.box(N.white,x,3,z+s*2.3,w,.25,.24);
      for(let i=-3;i<=3;i++)k.box(N.ink,x+i*w/7,.65,z,.8,3,4);
    }
    // A sheltered waiting area, an open cargo apron and a freighter.
    for(const z of [13,22,31]){
      const x=4-z*.18;
      k.box(0x295779,x,2.6,z,7,1.2,9);
      k.box(N.white,x,4.6,z,7,3,9);
      for(const s of N.sides)k.box(N.ink,x+3.5*s,4.6,z,.2,1.7,7);
      k.box(N.slate,x,6.3,z,9,.55,9.3);
    }
    for(let i=0;i<4;i++)boat(k,-6-i*2.8,i*14,1.4,[red,N.gold,N.green][i%3]);
    const ship=k.frame(-24,72,-.18);
    ship(red,0,1.2,0,11,2.3,50);
    ship(0x1c344b,0,3,0,11,2,50);
    ship(N.white,0,6,18,10,5,12);
    ship(N.ink,0,8,18,10.2,1,11);
    ship(N.white,0,9,18,11,.6,13);
    for(let i=0;i<5;i++)for(let j=-1;j<=1;j++){
      const h=2+(i+j)%2;
      for(let u=0;u<h;u++)ship([0x88382f,0x325256,0x904432][(i+j+u+1)%3],3.2*j,5.25+2.6*u,-19+i*6.2,3,2.5,6);
    }
    ship(N.gold,0,9,12,.8,10,.8);
    ship(N.gold,0,13.6,5,.7,.7,16);
  },35),bearing:-67,outline:[[-12,-24,12,-24,45,0,45,14,40,14,40,81,40,92,-6,92,-10,120,-34,120,-40,72,-40,27]]}
];
