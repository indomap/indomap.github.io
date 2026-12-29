import * as areaRegencyGresik from '../../regency-gresik/landmark.js';
import * as THREE from 'three';
import { footprints } from '../../../../src/models/district-plans.js';

import { ball, cone, drum, white } from '../../../_islands/shared.js';

const group='Bawean',cream=0xefe7d2,green=0x2d6a55,gold=0xd9a93a,bud=new THREE.OctahedronGeometry(.5,1);
export const plans={
  ...areaRegencyGresik.plans()
};
Object.assign(footprints,plans);

const roundTower=(k,x,z,y,h)=>{
  const {shape}=k;
  shape(drum,white,x,y+h/2,z,3,h,3);shape(drum,green,x,y+h*.6,z,3.3,h*.16,3.3);shape(drum,white,x,y+h,z,3.9,.4,3.9);
  shape(drum,white,x,y+h+1.2,z,2.2,2.4,2.2);shape(drum,green,x,y+h+1.5,z,2.3,1,2.3);
  shape(ball,white,x,y+h+2.7,z,2.6,2.6,2.6);shape(cone,gold,x,y+h+4.6,z,.4,1.5,.4);
};

const round9=p=>(u,v)=>p.some(([a,b,r])=>Math.hypot(u-a,v-b)<r);
export const rows=[
  ...areaRegencyGresik.rows({ group, cream, green, gold, bud, roundTower, round9 })
];
export const stationSites={};
