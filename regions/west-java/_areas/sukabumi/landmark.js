import * as areaSukabumi from '../../sukabumi/landmark.js';
import * as areaRegencySukabumi from '../../regency-sukabumi/landmark.js';
import * as THREE from 'three';

import { footprints } from '../../../../src/models/district-plans.js';

// OSM ways 285843873, 1123676979, 777966162 and 1361608393. Heights estimated.
// The path at Situ Gunung includes the approaches on both sides.
export const plans={
  ...areaSukabumi.plans(),
  ...areaRegencySukabumi.plans()
};
Object.assign(footprints,plans);
const pi=Math.PI,ivory=0xf7f4e9,plaster=0xe8e2d5,slate=0x414b54,glass=0x293d45,steel=0x65747a,
  stone=0xb5b3a6,wood=0x91633b,teal=0x10998a,forest=0x196254,gold=0xe3b43c,inkBlue=0x273956;
const cap=new THREE.SphereGeometry(.5,28,12,0,2*pi,0,pi/2);
const shaft=new THREE.CylinderGeometry(.5,.5,1,12);
const finial=new THREE.ConeGeometry(.5,1,12);

const leaf=new THREE.IcosahedronGeometry(.5,0);
const group='Sukabumi';
export const rows=[
  ...areaSukabumi.rows({ pi, ivory, plaster, slate, glass, steel, stone, forest, gold, inkBlue, group }),
  ...areaRegencySukabumi.rows({ pi, ivory, plaster, slate, glass, steel, stone, wood, teal, forest, gold, inkBlue, cap, shaft, finial, leaf, group })
];
export const stationSites={'ka:SI':'stasiunSmi'};
