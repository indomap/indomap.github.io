import * as areaRegencyBanyuwangi from '../../regency-banyuwangi/landmark.js';
import * as areaRegencySitubondo from '../../regency-situbondo/landmark.js';
import * as areaRegencyBondowoso from '../../regency-bondowoso/landmark.js';
import * as THREE from 'three';

import { footprints } from '../../../../src/models/district-plans.js';

const group='Banyuwangi dan Ijen',pi=Math.PI,sides=[-1,1];
const white=0xf6f3ea,grey=0xaab0b2,dark=0x393835,slate=0x5b5a56,glass=0x2c5266,blue=0x2b66b0,
  yellow=0xf2b81f,red=0xc8242f,gold=0xdf9f2c,grass=0x7c9a45,skin=0xf0dcb4,wood=0x6b452b,tile=0xb04a30;
const drum=new THREE.CylinderGeometry(.5,.5,1,28),ball=new THREE.SphereGeometry(.5,18,12),
  bead=new THREE.IcosahedronGeometry(.5,0),
  cone=new THREE.ConeGeometry(.5,1,10),pyramid=new THREE.ConeGeometry(.7071,1,4).rotateY(pi/4),
  crown=new THREE.CylinderGeometry(.5,.36,1,20);
const lathe=points=>new THREE.LatheGeometry(points.map(p=>new THREE.Vector2(...p)),14);
const skirt=lathe([[0,0],[.62,0],[.6,.5],[.72,1.4],[.93,2.6],[1,3.25],[.86,3.85],[0,3.85]]);
const torso=lathe([[0,0],[.78,0],[.7,.35],[.83,1.1],[.92,1.6],[.72,2.05],[.3,2.3],[0,2.3]]);
// A pointed hull, bow towards +u, one metre in every direction.
const hull=(()=>{
  const s=new THREE.Shape([[-.5,-.5],[.12,-.5],[.36,-.3],[.5,0],[.36,.3],[.12,.5],[-.5,.5]].map(p=>new THREE.Vector2(...p)));
  return new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}).rotateX(pi/2);
})();

// Outlines from OSM. Positions of piers and moorings from the aerial picture.
export const plans={
  ...areaRegencyBanyuwangi.plans(),
  ...areaRegencySitubondo.plans(),
  ...areaRegencyBondowoso.plans()
};
Object.assign(footprints,plans);

const areaRegencyBanyuwangiRows=areaRegencyBanyuwangi.rows({ group, pi, sides, white, grey, dark, slate, glass, blue, yellow, red, gold, grass, skin, wood, tile, drum, ball, bead, cone, pyramid, crown, skirt, torso, hull });
export const rows=[
  ...areaRegencyBanyuwangiRows[0],
  ...areaRegencySitubondo.rows({ group, sides, white, grey, red, gold, tile, drum, ball, cone }),
  ...areaRegencyBondowoso.rows({ group, pi, sides, white, drum, ball, bead, cone, crown }),
  ...areaRegencyBanyuwangiRows[1]
];
export const stationSites={'ka:KTG':'ketapangKA'};
