import * as areaKabNgawi from '../../kab-ngawi/landmark.js';
import * as areaMadiun from '../../madiun/landmark.js';
import * as areaKabPonorogo from '../../kab-ponorogo/landmark.js';
import * as areaKabMagetan from '../../kab-magetan/landmark.js';
import * as areaKabTrenggalek from '../../kab-trenggalek/landmark.js';
import * as areaKabMadiun from '../../kab-madiun/landmark.js';
import * as areaKabNganjuk from '../../kab-nganjuk/landmark.js';
import * as areaKabTulungagung from '../../kab-tulungagung/landmark.js';
import * as areaKabPacitan from '../../kab-pacitan/landmark.js';
import * as THREE from 'three';

import { footprints } from '../../../../src/models/district-plans.js';
import { facet } from '../../../../src/models/kawasan/bogor.js';

// OSM footprints in metres. The station, park and promenade each have
// separate parts so that nearby homes, streets and shops keep their space.
const shore=[-320,114,-373,6,-309,-72,-50,-159,57,-237,165,-252,198,-238,340,-122,354,-87,364,-32,348,65,381,118,331,222,174,250,104,215,48,242,-104,227,-170,181,-251,178];
export const plans={
  ...areaKabNgawi.plans(),
  ...areaMadiun.plans(),
  ...areaKabPonorogo.plans(),
  ...areaKabMagetan.plans({ shore }),
  ...areaKabTrenggalek.plans(),
  ...areaKabMadiun.plans(),
  ...areaKabNganjuk.plans(),
  ...areaKabTulungagung.plans(),
  ...areaKabPacitan.plans()
};
Object.assign(footprints,plans);

const group='Madiun dan Pacitan',pi=Math.PI,range=(n,f)=>{for(let i=0;i<n;i++)f(i);};
const cream=0xfff2cf,white=0xf8f6ed,steel=0x8d979c,ochre=0xd9a84a,tile=0x953f31,grey=0x727983,slate=0x354253,
  shade=0x273237,teal=0x267c72,brick=0x995133,gold=0xe8b550,blue=0x156aad,green=0x42844f;
const disc=new THREE.CylinderGeometry(.5,.5,1,16),cone=new THREE.ConeGeometry(.5,1,12),
  sphere=new THREE.SphereGeometry(.5,10,6),hill=new THREE.SphereGeometry(.5,16,6,0,2*pi,0,pi/2),
  tree=new THREE.IcosahedronGeometry(.5,0);

// Coconut palm, its fronds as bent leaves.
function palm(k,x,z,h=9,y=0){
  k.beam(0x8a6d4b,[x,y,z],[x+h*.08,y+h,z],.2);
  for(let j=0;j<(k.detail?9:5);j++){
    const a=j*2.4,tip=(r,w,e)=>[x+h*.08+r*Math.cos(a)-w*Math.sin(a),y+h+e,z+r*Math.sin(a)+w*Math.cos(a)];
    for(const s of [-1,1])facet(k,j%2?0x4c7d3c:0x6a9446,[tip(0,0,0),tip(1.9,s*.7,.9),tip(4.2,0,-.9)]);
  }
}
const crowd=(k,x,z,r,h,c=0x3a7241)=>{k.beam(0x6b4c38,[x,0,z],[x,h*.6,z],.35);k.shape(tree,c,x,h*.66,z,2*r,h*.68,2*r,x);};

export const rows=[
  ...areaKabNgawi.rows({ group, pi, cream, white, ochre, tile, shade, brick, green, tree }),
  ...areaMadiun.rows({ group, pi, cream, white, ochre, tile, grey, slate, shade, gold, green, disc, cone, sphere, tree }),
  ...areaKabPonorogo.rows({ group, pi, cream, white, ochre, shade, teal, brick, gold, disc, cone }),
  ...areaKabMagetan.rows({ shore, group, cream, white, tile, slate, brick, gold, blue, tree }),
  ...areaKabTrenggalek.rows({ group, range, cream, white, grey, gold, blue, disc }),
  ...areaKabMadiun.rows({ group, white, brick, green, disc, sphere, tree, crowd }),
  ...areaKabNganjuk.rows({ group, pi, white, gold, disc, sphere, palm, crowd }),
  ...areaKabTulungagung.rows({ group, white, steel, slate, blue }),
  ...areaKabPacitan.rows({ group, pi, cone, tree, palm })
];
export const stationSites={'ka:MN':'madiunKA'};
