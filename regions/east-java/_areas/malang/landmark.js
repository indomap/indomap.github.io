import * as areaMalang from '../../malang/landmark-malang.js';
import * as areaRegencyMalang from '../../regency-malang/landmark.js';
import * as areaBatu from '../../batu/landmark-malang.js';
import * as areaRegencyKediri from '../../regency-kediri/landmark.js';
import * as areaBlitar from '../../blitar/landmark.js';
import * as areaRegencyBlitar from '../../regency-blitar/landmark.js';
import * as areaKediri from '../../kediri/landmark.js';
import * as areaRegencyPasuruan from '../../regency-pasuruan/landmark-malang.js';
import * as areaPasuruan from '../../pasuruan/landmark.js';
import * as areaRegencyLumajang from '../../regency-lumajang/landmark.js';
import * as prigen from '../../regency-pasuruan/landmark.js';
import * as batu from '../../batu/landmark.js';
import * as malangCity from '../../malang/landmark.js';
import * as THREE from 'three';
import { footprints } from '../../../../src/models/district-plans.js';

const group='Malang dan Kediri',pi=Math.PI,sides=[-1,1];
const ivory=0xf4e8cb,trim=0xfff5e0,stone=0x817c70,shadow=0x48423c,wood=0x663c26,
  brass=0xeab841,steel=0x475567,glass=0x285269,red=0xba4030,grass=0x7ea94a;
const drum=new THREE.CylinderGeometry(.5,.5,1,32),spire=new THREE.ConeGeometry(.5,1,8),
  taper=new THREE.CylinderGeometry(.24,.5,1,8),ball=new THREE.SphereGeometry(.5,12,8),
  crown=new THREE.IcosahedronGeometry(.5,0),cap=new THREE.SphereGeometry(.5,24,10,0,2*pi,0,pi/2),dish=new THREE.SphereGeometry(.5,10,4,0,2*pi,0,pi/2),post=new THREE.CylinderGeometry(.5,.5,1,8);
const circle=r=>Array.from({length:32},(_,i)=>[r*Math.cos(i*pi/16),r*Math.sin(i*pi/16)]).flat();
const rect=(x,z)=>[-x,-z,x,-z,x,z,-x,z];

// Axes and footprints in metres from the OSM park, buildings and dam crest.
export const plans={
  ...malangCity.plans,
  ...areaMalang.plans({ circle }),
  ...areaRegencyMalang.plans({ rect }),
  ...prigen.plans,
  ...batu.plans,
  ...areaRegencyKediri.plans({ circle }),
  ...areaBlitar.plans({ rect }),
  ...areaRegencyBlitar.plans(),
  ...areaKediri.plans({ rect }),
  ...areaRegencyPasuruan.plans({ rect }),
  ...areaPasuruan.plans(),
  ...areaRegencyLumajang.plans()
};
Object.assign(footprints,plans);

// Receding stone courses, with a separate lintel and jambs on every face.
function shrine({box,frame,detail},x,z,s){
  const tier=(y,h,w,c)=>box(c,x,(y+h/2)*s,z,w*s,h*s,w*s);
  tier(0,1.7,15,stone);
  tier(1.7,.4,15.4,shadow);
  tier(2.1,4,10,0x837866);
  tier(6.1,.45,11.2,stone);
  tier(6.55,4.7,6.4,0x938572);
  for(let i=0;i<6;i++)tier(11.25+i*.6,.62,8.4-i*1.15,i%2?stone:shadow);
  for(let i=0;i<4;i++){
    const wall=frame(x,z,i*pi/2),b=(c,u,y,v,w,h,d)=>wall(c,u*s,y*s,v*s,w*s,h*s,d*s);
    b(stone,0,4.1,5,5,4,2.1);
    b(shadow,0,3.8,6.1,2.4,3.5,.3);
    b(stone,0,6.1,5.4,5.6,.65,2.6);
    b(shadow,0,8.7,3.23,1.6,2.85,.15);
    if(detail){
      for(const a of sides)for(const j of [0,1]){
        b(0xada08b,a*(1.5+j*.48),3.82,6.28,.36,3.42,.55);
        b(shadow,a*(4.2+j*1.8),1.05,7.5,1.32,.79,.13);
      }
      for(let j=0;j<4;j++)b(stone,0,.3+j*.48,8.1-j*.5,3,.5,.54);
      for(let j=0;j<3;j++)b(j%2?stone:shadow,0,6.6+j*.42,5.45,4.9-j*1.1,.48,2.1-j*.62);
    }
  }
}

const areaRegencyMalangRows=areaRegencyMalang.rows({ group, sides, ivory, trim, steel, red, shrine });
const areaRegencyPasuruanRows=areaRegencyPasuruan.rows({ group, pi, sides, trim, brass, steel, drum, spire, taper, ball, crown, post });
export const rows=[
  ...areaMalang.rows({ group, pi, sides, ivory, trim, stone, shadow, wood, brass, steel, glass, red, grass, drum, spire, taper, ball }),
  ...areaRegencyMalangRows[0],
  ...areaBatu.rows({ group, sides, ivory, trim, brass, steel, glass, red, ball }),
  ...areaRegencyKediri.rows({ group, pi, sides, ivory, trim, wood, brass, steel, glass, grass, drum, ball }),
  ...areaBlitar.rows({ group, sides, trim, shadow, wood, brass }),
  ...areaRegencyBlitar.rows({ group, sides, stone, shadow, grass, shrine }),
  ...areaRegencyMalangRows[1],
  ...areaKediri.rows({ group, pi, sides }),
  ...areaRegencyPasuruanRows[0],
  ...prigen.rows,
  ...areaRegencyPasuruanRows[1],
  ...areaPasuruan.rows({ group, pi, sides, brass, drum, spire, ball, crown, cap, dish, post }),
  ...areaRegencyLumajang.rows({ pi, ball, crown }),
  ...batu.rows,
  ...malangCity.rows
];
export const stationSites={'ka:ML':'malangKA'};
