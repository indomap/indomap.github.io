import * as areaProbolinggo from '../../probolinggo/landmark.js';
import * as areaRegencyJember from '../../regency-jember/landmark.js';
import * as areaRegencyProbolinggo from '../../regency-probolinggo/landmark.js';
import * as THREE from 'three';
import { footprints } from '../../../../src/models/district-plans.js';
import { sign } from '../../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, round, row, wall } from '../../../../src/models/area/bogor.js';

const group='Bromo dan Jember',pi=Math.PI,sides=[-1,1];
const white=0xfff5df,ivory=0xf5e5bd,slate=0x434d56,wood=0x673d26,glass=0x275064,
  tile=0x9e4231,green=0x236343,stone=0x797363,gold=0xe9ba4b;
const column=new THREE.CylinderGeometry(.5,.5,1,20);
const stack=new THREE.CylinderGeometry(.32,.5,1,20);
const medallion=column.clone().rotateZ(pi/2);
const crag=new THREE.IcosahedronGeometry(.5,0);
const rect=(w,d)=>[-w,-d,w,-d,w,d,-w,d];

// Local axes of OSM buildings and platform roofs. Keep both tracks clear.
export const plans={
  ...areaProbolinggo.plans({ rect }),
  ...areaRegencyJember.plans({ rect }),
  ...areaRegencyProbolinggo.plans({ rect })
};
Object.assign(footprints,plans);

function station(k,p,{id}){
  const {box,detail,beam}=k,jr=id==='stasiunJember',x=jr?-12:2;
  const z=jr?6.5:3,roof=jr?slate:tile;
  box(ivory,0,3.6,z-6,71,7.2,12);
  hipped(k,0,z-6,72,13,7.2,3.7,roof);
  for(const s of sides){
    row(k,wall(0,z-6+s*6,s<0?pi:0,68),19,.9,1.8,4.5,{geo:jr?undefined:round,trim:white,color:glass});
    box(white,0,5.9,z-6+s*6,72,.4,.4);
  }
  box(white,x,4.6,z+1,18,9.2,8);
  facet(k,white,[[x-9,9.2,z+5],[x+9,9.2,z+5],[x,14,z+5]],[0,0,1]);
  pitched(k,x,z+1,10,19,9.1,5,roof,pi/2);
  row(k,wall(x,z+5,0,16),4,.4,2.7,5.6,{geo:jr?undefined:round,color:glass});
  if(jr){
    box(wood,x,5.9,z+6.1,19,.38,3.5);
    for(const t of [-8,-4,0,4,8])box(white,x+t,3,z+7.4,.42,6,.42);
    for(let t=-2;t<=2;t++)box(wood,x+t*1.2,10.8,z+5.12,.6,2.2-Math.abs(t)*.56,.18);
  }
  sign(k,wall(x,z+5.1,0,17),jr?'JEMBER':'PROBOLINGGO',7.25,1.33,'#182d60',.13);
  box(wood,x,10,z+5.1,4,.24,.18);
  box(white,0,4.6,z+1.6,71,.36,3.5);
  if(detail)for(let j=-8;j<=8;j++){
    const u=j*4.2;
    if(Math.abs(x-u)<10)continue;
    box(wood,u,2.3,z+3,.22,4.6,.22);
    for(const s of sides)beam(wood,[u,3.6,z+3],[u+s*.9,4.5,z+3],.13);
  }
  const a=jr?-19.5:2.6,b=jr?-21.6:-16,length=jr?223:41;
  pitched(k,a,b,length,13,7.8,1.7,slate);
  const span=jr?16:4;
  for(let i=0;i<span;i++){
    const u=a+length*((i+.5)/span-.5);
    box(slate,u,3.95,b+5.6,.32,7.9,.32);
    if(detail)beam(white,[u,5.4,b+5.6],[u,8.5,b-3.8],.27);
  }
}

const areaRegencyJemberRows=areaRegencyJember.rows({ group, pi, sides, white, ivory, wood, glass, tile, green, gold, column, medallion, crag, station });
export const rows=[
  ...areaProbolinggo.rows({ group, station }),
  ...areaRegencyJemberRows[0],
  ...areaRegencyProbolinggo.rows({ group, pi, sides, white, slate, wood, tile, stone, gold, column, stack }),
  ...areaRegencyJemberRows[1]
];
export const stationSites={'ka:PB':'stasiunProbolinggo','ka:JR':'stasiunJember'};
