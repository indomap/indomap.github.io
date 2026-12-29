import * as areaRegencyGarut from '../../regency-garut/landmark.js';
import * as areaTasikmalaya from '../../tasikmalaya/landmark.js';
import * as areaRegencyTasikmalaya from '../../regency-tasikmalaya/landmark.js';
import * as areaRegencyPangandaran from '../../regency-pangandaran/landmark.js';
import * as areaRegencyCiamis from '../../regency-ciamis/landmark.js';
import * as areaBanjar from '../../banjar/landmark.js';
import * as THREE from 'three';
import { sign } from '../../../../src/models/bsd-landmarks.js';
import { footprints } from '../../../../src/models/district-plans.js';
import { facet, pitched, round, row, wall } from '../../../../src/models/area/bogor.js';

// OSM station halls, mosque, railway bridge and runway. Dimensions in metres.
// The coast is sampled from the same land boundary as the regional overview.
export const plans={
  ...areaRegencyGarut.plans(),
  ...areaTasikmalaya.plans(),
  ...areaRegencyTasikmalaya.plans(),
  ...areaRegencyPangandaran.plans(),
  ...areaRegencyCiamis.plans(),
  ...areaBanjar.plans()
};
Object.assign(footprints,plans);
const group='Priangan Timur',pi=Math.PI,white=0xf5f2e7,steel=0x586471,blue=0x223e63,glass=0x344b58,
  terra=0x974b34,stone=0xa6a6a0,black=0x363636,gold=0xedb640,wood=0x845639,green=0x32735b;
const dome=new THREE.SphereGeometry(.5,24,10,0,pi*2,0,pi/2);
const ball=new THREE.SphereGeometry(.5,18,10),lowball=new THREE.SphereGeometry(.5,8,5);
const crown=new THREE.IcosahedronGeometry(.5,0),cap=new THREE.ConeGeometry(.5,1,10);
function station(k,p,o){
  const {box}=k,garut=o.id==='garutKA',tasik=o.id==='tasikKA';
  const w=garut?88:tasik?73:62,d=garut?13:tasik?12:9,h=garut?9:5,mid=garut?0:tasik?-2:5;
  const label=garut?'GARUT':tasik?'TASIKMALAYA':'CIBATU',z=garut?0:tasik?-2:-1;
  box(white,0,h/2,z,w,h,d);
  box(stone,0,.55,z,w+.25,1.1,d+.25);
  pitched(k,0,z,w+2,d+2,h,garut?1:2.25,garut||tasik?steel:terra);
  const front=z+d/2;
  for(const s of [-1,1]){
    const x=mid+s*(w/4+4)-mid/2,len=w/2-10-s*mid;
    row(k,wall(x,front,0,len),garut?9:6,1,2.35,2.72,{trim:stone,color:glass});
    if(garut)row(k,wall(x,front,0,len),8,5.55,2.15,2.13,{trim:steel,color:0x95a2a9});
    for(let j=0;j<5;j++)box(garut?steel:white,x+(j-2)*len/5,h/2,front+.22,.4,h,.52);
  }
  box(steel,0,4.35,front+.34,w+.4,.42,1.22);
  const gate=garut?17:tasik?19:8;
  box(white,mid,h*.53,front+1.5,gate,h*1.06,3);
  row(k,wall(mid,front+3,0,gate),3,.2,gate*.24,3.7,{geo:garut?round:null,color:glass});
  if(garut){
    box(white,0,9.7,6,17,3,7);
    k.shape(dome,0xb8bdc3,0,11,6,16,5.6,7);
    for(const y of [9.6,11.1])box(steel,0,y,6,18,.43,8);
    for(let i=-2;i<=2;i++)box(glass,2*i,8,9.6,1,.78,.22);
    box(steel,0,6.8,15,.09,13.6,.09);
    for(let i=0;i<2;i++)box(i?0xc72b26:white,1.5,12+i*.76,15,3,.76,.08);
  }else if(tasik){
    for(let i=0;i<4;i++){
      box(white,mid,6.1+1.5*i,4,15-i*2,1.7,10-i);
      row(k,wall(mid,9-i*.5,0,12-i*2),5,5.65+1.5*i,1,.69,{color:glass});
      box(steel,mid,6.96+1.5*i,4,17-i*2,.29,11-i);
    }
  }else{
    pitched(k,mid,6,11,10,5.45,2.2,steel,pi/2);
    facet(k,white,[[mid-5,5.45,11],[mid+5,5.45,11],[mid,7.65,11]],[0,0,1]);
  }
  const canopy=front+4.7;
  box(steel,mid,4.4,canopy,gate+2,.28,4.8);
  for(const s of [-1,1])box(white,mid+s*gate*.44,2.2,canopy+1.7,.57,4.4,.57);
  box(white,mid,5.1,canopy+2.26,gate+1,1.28,.26);
  sign(k,wall(mid,canopy+2.4,0,gate),label,5.12,garut||tasik?1.03:.72,'#233864',.06);
  const back=z-d/2-1.15;
  box(stone,0,.34,back,110,.68,2.65);
  box(gold,0,.7,back-1,110,.045,.18);
  pitched(k,0,back,108,4.2,4.7,.68,steel);
  for(let i=-8;i<=8;i++){
    box(white,6.4*i,2.66,back,.2,4.5,.2);
    if(k.detail)for(const s of [-1,1])k.beam(steel,[6.4*i,3.7,back],[6.4*i,4.8,back+s*1.6],.057);
  }
  box(blue,0,3.4,back-.15,11,1.28,.25);
  sign(k,wall(0,back-.29,pi,11),label,3.4,.8,'#ffffff',.05);
}

// Local centre, length, width and roof direction of the OSM houses.
const homes=[[-68,54,15,4,-0.07],
  [-66,36,11,5,-0.07],
  [-66,45,11,6,-0.07],
  [-65,20,11,5,-0.07],
  [-64,28,13,5,-0.07],
  [-62,59,11,4,-0.07],
  [-56,69,17,7,-0.07],
  [-52,18,7,3,-0.07],
  [-52,23,9,3,-0.07],
  [-51,30,11,5,-0.07],
  [-51,56,8,5,-0.07],
  [-50,39,12,5,-0.07],
  [-50,47,11,6,-0.07],
  [-41,19,9,5,-0.07],
  [-39,12,11,3,-0.07],
  [-37,7,11,4,-0.07],
  [-37,39,9,4,-0.07],
  [-37,47,11,4,-0.07],
  [-37,55,11,6,-0.07],
  [-36,33,11,4,-0.07],
  [-33,0,13,6,-0.07],
  [-33,26,10,4,-0.07],
  [-30,-10,10,5,-0.07],
  [-25,52,9,4,-0.07],
  [-24,-31,10,3,-0.07],
  [-24,-24,11,6,-0.07],
  [-24,14,9,5,-0.07],
  [-24,20,9,4,-0.07],
  [-24,43,10,7,-0.07],
  [-23,-37,7,5,0.04],
  [-23,36,10,3,-0.07],
  [-22,-48,10,5,0.0],
  [-22,7,7,5,-0.07],
  [-21,-63,9,3,-0.05],
  [-21,-55,9,5,-0.02],
  [-19,-1,10,5,-0.07],
  [-14,19,7,4,-0.07],
  [-14,26,8,5,-0.07],
  [-14,32,7,3,-0.07],
  [-13,10,7,6,1.5],
  [-13,38,8,3,-0.07],
  [-13,45,7,4,-0.07],
  [-13,51,7,4,-0.07],
  [-12,-35,7,4,-0.07],
  [-11,-46,8,5,-0.07],
  [-11,-40,8,3,-0.07],
  [-10,-54,7,4,-0.07],
  [-10,59,9,5,-0.07],
  [-9,-10,11,10,1.17],
  [-8,-61,7,5,-0.1],
  [-6,26,6,5,1.5],
  [-6,45,5,4,-0.07],
  [-5,-23,17,9,-0.34],
  [-5,11,7,6,1.5],
  [-5,19,6,4,-0.07],
  [-4,-33,7,4,-0.07],
  [-4,51,6,3,-0.07],
  [-3,-38,7,4,-0.07],
  [-2,-45,6,5,-0.07],
  [0,-60,6,5,-0.09],
  [1,38,5,4,-0.07],
  [2,19,6,4,-0.07],
  [2,27,6,6,1.5],
  [2,33,6,4,-0.07],
  [3,-31,5,4,-0.07],
  [3,11,8,5,1.5],
  [5,-44,5,5,1.5],
  [5,-37,5,4,-0.07],
  [6,-58,5,4,-0.27],
  [6,-51,6,4,-0.16],
  [6,62,7,5,-0.07],
  [8,45,6,4,-0.07],
  [9,27,6,5,-0.07],
  [10,12,9,4,1.5],
  [11,-34,7,5,-0.07],
  [12,-41,7,6,-0.07],
  [14,62,5,5,-0.07],
  [15,-22,7,4,-0.07],
  [15,-7,14,9,-0.14],
  [15,45,5,4,-0.07],
  [16,13,6,5,1.5],
  [16,21,5,5,1.5],
  [16,28,6,5,1.5],
  [16,51,5,4,-0.07],
  [17,-63,7,7,-0.15],
  [19,-39,6,5,1.5],
  [19,-32,6,4,-0.07],
  [19,-27,6,3,-0.07],
  [20,62,6,4,1.5],
  [23,22,7,5,-0.07],
  [23,40,6,3,-0.07],
  [23,46,7,4,-0.07],
  [24,-20,8,5,-0.07],
  [24,13,7,5,1.5],
  [24,52,7,4,-0.07],
  [25,-47,7,5,-0.07],
  [26,-53,7,4,-0.11],
  [27,-59,7,4,0.0],
  [27,-37,7,5,-0.07],
  [27,61,6,4,1.5],
  [28,-31,8,4,-0.07],
  [32,36,10,4,-0.07],
  [33,-7,10,9,-0.14],
  [33,22,10,6,-0.07],
  [33,30,12,5,-0.07],
  [34,14,10,5,-0.07]];

const eight=new THREE.CylinderGeometry(.5*1.0824,.5*1.0824,1,8).rotateY(pi/8),flare=new THREE.CylinderGeometry(.5*1.0824,.3*1.0824,1,8).rotateY(pi/8),disc=new THREE.CylinderGeometry(.5,.5,1,32);
// Tall window with a pointed head, in unit size.
const point=new THREE.ExtrudeGeometry(new THREE.Shape([[-.5,0],[.5,0],[.5,.8],[0,1],[-.5,.8]].map(v=>new THREE.Vector2(...v))),{depth:1,bevelEnabled:false});
const palm=(k,x,z,h)=>{k.beam(wood,[x,0,z],[x,h,z],.24);const n=k.detail?9:5;for(let i=0;i<n;i++){const a=i*2*pi/n,q=(r,y)=>[x+Math.cos(a)*r,h+y,z+Math.sin(a)*r];k.beam(0x5a883d,q(0,0),q(1.4,.7),.17);k.beam(0x4f7a3b,q(1.4,.7),q(2.7,-.5),.15);}};

const areaRegencyGarutRows=areaRegencyGarut.rows({ group, pi, white, steel, glass, terra, stone, black, green, dome, station });
const areaRegencyTasikmalayaRows=areaRegencyTasikmalaya.rows({ group, white, stone, black, wood, crown, homes });
export const rows=[
  ...areaRegencyGarutRows[0],
  ...areaTasikmalaya.rows({ group, station }),
  ...areaRegencyTasikmalayaRows[0],
  ...areaRegencyPangandaran.rows({ group, pi, white, steel, blue, glass, terra, stone, black, gold, wood, green, cap }),
  ...areaRegencyGarutRows[1],
  ...areaRegencyTasikmalayaRows[1],
  ...areaRegencyCiamis.rows({ group, pi, ball, lowball, crown, eight, flare, disc, point, palm }),
  ...areaBanjar.rows({ group, pi, white, glass, stone, gold })
];
export const stationSites={'ka:GRT':'garutKA','ka:CB':'cibatuKA','ka:TSM':'tasikKA','ka:BJR':'banjarKA'};
