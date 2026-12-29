import * as areaCilegon from '../../cilegon/landmark.js';
import * as areaSerang from '../../serang/landmark.js';
import * as areaRegencyLebak from '../../regency-lebak/landmark.js';
import * as areaRegencySerang from '../../regency-serang/landmark.js';
import * as areaRegencyPandeglang from '../../regency-pandeglang/landmark.js';
import * as THREE from 'three';

import { footprints } from '../../../../src/models/district-plans.js';
import { facet } from '../../../../src/models/area/bogor.js';

// Local frames from OpenStreetMap ways at Merak, Banten Lama and Karian.
// Dimensions in metres. Heights and details above the plans are estimates.
export const plans={
  ...areaCilegon.plans(),
  ...areaSerang.plans(),
  ...areaRegencyLebak.plans(),
  ...areaRegencySerang.plans(),
  ...areaRegencyPandeglang.plans()
};
Object.assign(footprints,plans);

const white=0xf6f1df,stone=0xc9c3ab,tile=0xb44526,teak=0x583628,ink=0x253441,glass=0x285269,
  navy=0x17416b,orange=0xf29722,gold=0xe3b248,steel=0x63707a,pi=Math.PI;
const octagon=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8);
const taper=new THREE.CylinderGeometry(.364,.5,1,8).rotateY(pi/8);
const dome=new THREE.SphereGeometry(.5,24,8,0,2*pi,0,pi/2);
const tip=new THREE.ConeGeometry(.5,1,8);
const along=(k,a,b)=>k.frame((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(a[1]-b[1],b[0]-a[0]));

function palm(k,x,z,h){
  k.beam(0x917555,[x,0,z],[x+.35,h,z],.23);
  for(let j=0;j<9;j++){
    const a=j*2.4,r=h*(.26+.05*(j%3));
    const q=(u,v,y)=>[x+.35+u*Math.cos(a)+v*Math.sin(a),y,z-u*Math.sin(a)+v*Math.cos(a)];
    const crown=q(0,0,h),mid=q(r*.55,0,h+1.1),end=q(r,0,h-1+j%3);
    for(const s of [-1,1]){
      const edge=q(r*.54,.57*s,h+.68),color=[0x668037,0x486c35,0x85a34a][j%3];
      facet(k,color,[crown,mid,edge]);
      facet(k,color,[mid,end,edge]);
    }
  }
}

// Cikoneng: a twelve-sided iron tower of 1885, 58 m high, with its plaque and
// windows towards the sea. The quay in front marks kilometre nought.
const rough=new THREE.IcosahedronGeometry(.5),orb=new THREE.SphereGeometry(.5,14,10),dodeca=new THREE.CylinderGeometry(.5,.5,1,12).rotateY(pi/12);
const shaft=new THREE.CylinderGeometry(3.5/18.4,.5,1,12,1,true).rotateY(pi/12),pole=new THREE.CylinderGeometry(.5,.5,1,8);

const drumA=new THREE.CylinderGeometry(.5,.5,1,28);

const ivoryP=0xf1eadb,dial=new THREE.CylinderGeometry(.5,.5,1,18).rotateX(pi/2);

const group='Banten';
export const rows=[
  ...areaCilegon.rows({ white, stone, tile, teak, ink, glass, navy, orange, gold, steel, pi, dome, along, palm, group }),
  ...areaSerang.rows({ plans, white, stone, tile, teak, ink, gold, steel, pi, octagon, taper, dome, tip, palm, group }),
  ...areaRegencyLebak.rows({ white, tile, navy, gold, steel, group }),
  ...areaRegencySerang.rows({ plans, white, stone, ink, steel, pi, taper, dome, palm, orb, dodeca, shaft, pole, drumA, group }),
  ...areaRegencyPandeglang.rows({ white, stone, ink, orange, gold, steel, pi, octagon, dome, tip, palm, rough, orb, drumA, ivoryP, dial, group })
];
export const stationSites={'ka:MER':'stasiunMerak'};
