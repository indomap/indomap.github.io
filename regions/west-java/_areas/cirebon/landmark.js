import * as areaCirebon from '../../cirebon/landmark.js';
import * as areaRegencyMajalengka from '../../regency-majalengka/landmark.js';
import * as areaRegencySubang from '../../regency-subang/landmark.js';
import * as areaRegencySumedang from '../../regency-sumedang/landmark.js';
import * as areaRegencyCirebon from '../../regency-cirebon/landmark.js';
import * as areaRegencyIndramayu from '../../regency-indramayu/landmark.js';
import * as areaRegencyKuningan from '../../regency-kuningan/landmark.js';
import * as THREE from 'three';

import { footprints } from '../../../../src/models/district-plans.js';
import { facet, raised } from '../../../../src/models/area/bogor.js';

// Landmarks of Cirebon and the airport of Kertajati after photos and satellite
// imagery. Outlines are from OpenStreetMap; most heights are estimates.
export const plans={
  ...areaCirebon.plans(),
  ...areaRegencyMajalengka.plans(),
  ...areaRegencySubang.plans(),
  ...areaRegencySumedang.plans(),
  ...areaRegencyCirebon.plans(),
  ...areaRegencyKuningan.plans(),
  ...areaRegencyIndramayu.plans()
};
Object.assign(footprints,plans);

const pi=Math.PI,white=0xf7f5ee,brick=0xa4492f,clay=0xa8472f,shingle=0x4a3529,pane=0x3d5663,dark=0x2f3a42,teak=0x5b3a26;
const spire=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4),ball=new THREE.SphereGeometry(.5,12,8),rock=new THREE.DodecahedronGeometry(.5,0);
const drum=new THREE.CylinderGeometry(.5,.5,1,28),onion=new THREE.LatheGeometry([[.36,0],[.47,.14],[.5,.3],[.45,.5],[.32,.68],[.15,.84],[.04,.94],[0,1]].map(p=>new THREE.Vector2(...p)),16);
// Upper half of a lying cylinder: one wide, half high, along local Z.
const half=new THREE.CylinderGeometry(.5,.5,1,12,1,false,pi/2,pi).rotateX(pi/2);

// Kertajati: ten long vaults like the tail of a peacock, the pier with its
// bridges, the apron, the taxiways and the runway of 3000 m.
const taxi=[
  [[774,-1073],[779,-812],[784,-520],[802,342],[826,1584],[847,1621],[885,1638],[960,1637],[1008,1600],[1017,1564]],
  [[784,-520],[289,-510],[-351,-501]],[[784,-520],[931,-523],[960,-505],[976,-478]],[[777,-911],[799,-936],[836,-924],[893,-831],[949,-715],[974,-604]],
  [[815,1031],[842,1058],[872,1046],[949,908],[989,786],[1000,710]],[[774,-1073],[800,-1200],[900,-1250],[961,-1260]]];

// Patimban: quays, the yards for new cars and containers and the offices with
// green roofs. World places come from satellite imagery.
const paintwork=[0xeef0ef,0xc7cdd1,0x25292d,0xb3322c,0xeef0ef,0x6d767c],boxes=[0xb5452f,0x2e5f8f,0xd8a23a,0x3f7d5a,0xc9ccc8,0x7a3b3a];
const flat=(k,c,y,...points)=>facet(k,c,points.map(([u,v])=>[u,y,v]));
const along=(k,a,b)=>k.frame((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(a[1]-b[1],b[0]-a[0]));

const glassy=0x3f5f6d;

// Jatigede: a rock-fill crest of 1.7 km that bends twice, with the four gates
// of the spillway in it. Zero is 250 m above the sea and the lake is at ten.
const crest=[[140099,74816],[139918,74745],[139720,74662],[139637,74635],[139554,74628],[139308,74615],[139254,74615],[139203,74627],[139071,74672],[138934,74712],[138548,74818]];

const roundtree=(k,x,z,h,y=0)=>(y?raised(k,y):k).tree(x,z,h);
// A cube whose top is rounded on all four sides.
const cushion=new THREE.LatheGeometry([[1,0],[1,.45],[.95,.64],[.82,.82],[.6,.95],[.42,1],[0,1]].map(([r,y])=>new THREE.Vector2(r*Math.SQRT1_2,y)),4).rotateY(pi/4);

const slope=new THREE.CylinderGeometry(.41,.5,1,28),dish=new THREE.CylinderGeometry(.5,.36,1,12).rotateX(pi/2),ring=new THREE.LatheGeometry([0,1,2,3,4,5,6].map(i=>new THREE.Vector2(.36+.14*Math.cos(i*pi/3),.14*Math.sin(i*pi/3))),14).rotateX(pi/2);

// Balongan: tanks after the map, spheres for gas, process units between their
// roads and the flares by the sea. Heights are estimates.
const tanks='124,-327,44 -148,-529,41,1 -155,-665,41,1 131,-202,41 252,-208,41 -134,-329,40,1 -127,-175,40,1 219,-601,35 -310,625,34 228,-496,34 -392,628,34 236,-366,32,1 213,-702,31,1 -58,-670,29,1 -608,-332,29,1 -613,-408,29,1 -49,-535,28,1 -450,-600,27 -629,-639,27,1 -452,-685,27 -388,-687,27 -381,-607,27,1 -702,-634,27,1 -703,-706,27 -633,-710,27 -370,-372,25,1 -417,-86,25 -421,-184,25 -349,-90,25 -356,-189,25 -636,-106,22 -574,-110,22 -621,-511,21 -681,-509,21 -242,613,19 -674,-26,18 -568,-35,18 -620,-33,18 -624,-565,15 -686,-560,15 -575,-209,12 -670,-390,12 -704,-388,12 -606,-205,12 -700,-343,12 -665,-345,12 -608,-237,12 -576,-239,12 -69,-918,10,2 -160,-876,10,2 -69,-884,10,2 -184,-875,10,2 -36,-919,10,2 -186,-837,10,2 -213,-840,10,2 -128,-841,10,2 -158,-840,10,2 -67,-850,10,2 -36,-885,10,2 0,-887,10,2 2,-854,10,2 -216,-872,10,2 -124,-879,10,2 -34,-852,10,2 -380,-554,9 -347,-242,8 -290,58,8 -287,38,8 -260,54,6';
const units=[[-618,102,23,119],[-541,105,19,110],[-475,148,40,49],[-476,319,21,103],[-366,120,60,130],[-270,130,46,120],[-107,60,40,110],[-30,80,38,120],[-150,362,70,24],[-307,444,75,29],[-117,460,40,64],[-174,456,30,56],[-582,360,40,48],[-245,320,60,60],[60,470,50,60]];

const crown8=new THREE.IcosahedronGeometry(.5,0),kerb=new THREE.CylinderGeometry(.5,.5,1,16),sphere=new THREE.SphereGeometry(.5,8,6),tube=new THREE.CylinderGeometry(.5,.5,1,8),lying=new THREE.CylinderGeometry(.5,.5,1,8).rotateX(pi/2);

const crb='Cirebon';
export const rows=[
  ...areaCirebon.rows({ pi, white, brick, clay, shingle, pane, dark, teak, spire, rock, drum, onion, crb }),
  ...areaRegencyMajalengka.rows({ white, ball, half, taxi, crb }),
  ...areaRegencySubang.rows({ pi, pane, paintwork, boxes, flat, along, glassy }),
  ...areaRegencySumedang.rows({ pi, white, clay, pane, dark, ball, drum, crest, roundtree, cushion, crb }),
  ...areaRegencyCirebon.rows({ pi, clay, teak, ball, roundtree, slope, dish, ring, crb }),
  ...areaRegencyIndramayu.rows({ pi, ball, tanks, units, crown8, kerb, sphere, tube, lying, crb }),
  ...areaRegencyKuningan.rows({ pi, white, drum, crb })
];
export const stationSites={'ka:CN':'stasiunCrb'};
