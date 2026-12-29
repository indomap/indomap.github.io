import * as areaRegencyPati from '../../regency-pati/landmark.js';
import * as areaRegencyDemak from '../../regency-demak/landmark.js';
import * as areaRegencyKudus from '../../regency-kudus/landmark.js';
import * as areaRegencyJepara from '../../regency-jepara/landmark.js';
import * as areaRegencyRembang from '../../regency-rembang/landmark.js';
import * as areaRegencyGrobogan from '../../regency-grobogan/landmark.js';
import * as areaRegencyBlora from '../../regency-blora/landmark.js';
import * as THREE from 'three';

import { footprints } from '../../../../src/models/district-plans.js';
import { facet, hipped, row, spot, wall } from '../../../../src/models/area/bogor.js';

// Landmarks around mount Muria, Lasem and Blora after photos. Outlines are from
// OpenStreetMap, or from satellite imagery where the map has none. The front of
// each faces +z. Dimensions in metres; most heights are estimates.
export const plans={
  ...areaRegencyPati.plans(),
  ...areaRegencyDemak.plans(),
  ...areaRegencyKudus.plans(),
  ...areaRegencyJepara.plans(),
  ...areaRegencyRembang.plans(),
  ...areaRegencyGrobogan.plans(),
  ...areaRegencyBlora.plans()
};
Object.assign(footprints,plans);
const group='Muria dan Blora',pi=Math.PI,white=0xf5f3ea,cream=0xf0dfb4,stone=0xbdb8aa,dark=0x2d3338,glass=0x33505f,tile=0xb4583a,maroon=0x74382c,
  shingle=0x4a4745,brick=0xb2532f,clay=0x96422a,pale=0xc4683e,bronze=0x48433d,wood=0x5a3728,steel=0xc3cacb,silver=0xb9c1c6,gold=0xc9a13d,red=0xd3262b;
const post=new THREE.CylinderGeometry(.5,.5,1,10),disc=new THREE.CylinderGeometry(.5,.5,1,18).rotateX(pi/2),ball=new THREE.SphereGeometry(.5,12,8),
  half=new THREE.SphereGeometry(.5,24,9,0,2*pi,0,pi/2),octa=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),puff=new THREE.IcosahedronGeometry(.5,1),rock=new THREE.DodecahedronGeometry(.5,0),
  drape=new THREE.CylinderGeometry(.3,.5,1,9);
const lathe=(p,n=18)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n);
// Unit profiles: bulbous dome, tall dome, finial.
const onion=lathe([[.34,0],[.45,.12],[.5,.3],[.46,.5],[.32,.7],[.14,.85],[.04,.94],[0,1]]),egg=lathe([[.44,0],[.5,.2],[.48,.45],[.38,.7],[.2,.9],[0,1]],14),
  finial=lathe([[.5,0],[.5,.1],[.22,.16],[.36,.3],[.36,.36],[.14,.44],[.24,.56],[.1,.66],[0,1]],10);
const shapeOf=points=>new THREE.ExtrudeGeometry(new THREE.Shape(points.map(q=>new THREE.Vector2(...q))),{depth:1,bevelEnabled:false});
// Pointed arch outline: half width a, springing b, top c.
const ogive=(a,b,c,n=7)=>{const q=Array.from({length:n+1},(_,i)=>{const t=i/n;return [a*(1-t**2.1),b+(c-b)*t];});return [[a,0],...q,...q.slice(0,-1).reverse().map(([x,y])=>[-x,y]),[-a,0]];};
const lancet=shapeOf([[-.5,0],[.5,0],[.5,.5],[.36,.7],[0,1],[-.36,.7],[-.5,.5]]);

// Four sloping sides between two rectangles, with a dark eave board.
function tier(k,x,z,w,d,y,w1,d1,y1,color,eave=wood){
  for(const s of [-1,1]){
    facet(k,color,[[x-w/2,y,z+s*d/2],[x+w/2,y,z+s*d/2],[x+w1/2,y1,z+s*d1/2],[x-w1/2,y1,z+s*d1/2]]);
    facet(k,color,[[x+s*w/2,y,z-d/2],[x+s*w/2,y,z+d/2],[x+s*w1/2,y1,z+d1/2],[x+s*w1/2,y1,z-d1/2]]);
    if(k.detail)for(const e of [-1,1])k.beam(eave,[x+s*w/2,y+.1,z+e*d/2],[x+s*w1/2,y1+.08,z+e*d1/2],.12);
  }
  k.box(eave,x,y-.14,z,w-.1,.3,d-.1);
}
const mustaka=(k,x,y,z,w,h,c=gold)=>k.detail?k.shape(finial,c,x,y,z,w,h,w):k.box(c,x,y+h/2,z,w*.4,h,w*.4);
const flag=(k,x,z,h,y=0)=>{k.shape(post,0xe4e6e4,x,y+h/2,z,.12,h,.12);k.box(red,x+.85,y+h-.4,z,1.6,.55,.05);k.box(white,x+.85,y+h-.95,z,1.6,.55,.05);};
// Hall on a mapped outline that is part of a larger site.
function hall(k,p,key,h,rise,{color=tile,walls=white,over=1,shutter=glass,cut=1}={}){
  const [x,z,a,w,d]=plans[key],s=spot(p,x,z,a),f=k.frame(s.x,s.z,s.yaw);
  f(walls,0,h/2,0,w,h,d);f(stone,0,.35,0,w+.2,.7,d+.2);
  hipped(k,s.x,s.z,w,d,h,rise,color,{yaw:s.yaw,over,cut});
  for(let i=0;i<4;i++){
    const yaw=s.yaw+i*pi/2,l=i%2?d:w,o=(i%2?w:d)/2;
    row(k,wall(s.x+Math.sin(yaw)*o,s.z+Math.cos(yaw)*o,yaw,l),Math.round(l/4),1.2,1.7,2.2,{color:shutter,trim:0xffffff});
  }
  return s;
}
// A bronze figure in a long skirt; arms end at the given points.
function person(k,x,y,z,s,{arms=[],hat,sit,yaw=0,color=bronze}={}){
  const c=Math.cos(yaw),n=Math.sin(yaw),at=(u,v,w)=>[x+(u*c+w*n)*s,y+v*s,z+(w*c-u*n)*s];
  const put=(g,u,v,w,a,b,d)=>{const q=at(u,v,w);k.shape(g,color,...q,a*s,b*s,d*s,yaw);};
  const e=sit?.55:0;
  sit?put(drape,0,.2,.14,.95,.4,1):put(drape,0,.45,0,.5,.9,.42);
  put(octa,0,1.13-e,0,.44,.5,.27);put(ball,0,1.56-e,0,.24,.32,.27);put(ball,0,1.62-e,-.1,.24,.2,.22);
  if(hat)put(half,0,1.62-e,0,.62,.3,.62);
  for(const [i,a] of [[-1,arms[0]||[-.34,.72-e*.6,.14]],[1,arms[1]||[.34,.72-e*.6,.14]]])k.beam(color,at(i*.2,1.32-e,0),at(...a),.065*s);
}

// Courses of the brick tower: bottom, top, width.
const courses=[[4.6,5.2,10.4],[5.2,5.7,9.8],[5.7,7.2,9.2],[7.2,7.6,9.7],[7.6,8,10.1],[8,8.4,9.6],[8.4,9.6,9],[9.6,10,9.4],[10,10.4,8.7],[10.4,10.8,8],[10.8,11.2,7.3],[11.2,13.2,6.5],[13.2,13.5,7],[13.5,14.6,6.5],[14.6,15,7],[15,15.4,7.5],[15.4,15.8,8],[15.8,16.2,8.5]];

// The panel over the pointed arch of the museum gate in Jepara.
const gate=shapeOf([[-4.1,0],[-4.1,7.2],[4.1,7.2],[4.1,0],...ogive(3.5,1.6,6.1)]),rim=shapeOf([...ogive(3.5,1.6,6.1),...ogive(3.05,1.5,5.55).reverse()]),crown=shapeOf([[-3.8,0],[3.8,0],[0,1.4]]);

// Square Kufic on the front of the mosque: مسجد جامع لاسم, as cells [x,y,w,h].
const kufic=[[0,0,26.5,1],[27.4,0,28.6,1],[0,1,1,5],[55,1,1,6],
  [2,2,3,1],[2,3,1,3],[4,3,1,1],[3,4,8.4,1],[6.2,2,1,2],[8.2,2,1,2],[10.4,2,1,2],[2,6,13.5,1],[12.4,2,1,4],[14.5,2,1,4],[15.5,2,2.2,1],
  [17.6,4,8.8,1],[17.6,5,1,2],[19.2,2,1,2],[20.2,2,2.2,1],[23.5,2,2.9,1],[23.5,3,1,1],[25.4,3,1,1],[18.6,6,10.6,1],
  [27.4,1,1,3],[27.4,4,6.2,1],[29.4,2,4.2,1],[32.6,3,1,1],[30.5,6,1,1],
  [35.2,2,3,1],[37.2,3,1,1],[35.2,4,18.4,1],[39.4,2,4,1],[42.4,3,1,1],[44.6,2,1,2],[46.6,2,1,2],[48.6,2,1,2],[50.7,2,2.9,1],[50.7,3,1,1],[52.6,3,1,1],[33.4,6,21.6,1]];

// Bledug Kuwu: two round craters of wet grey mud in a salty flat. One bubble is
// about to burst, the other just has.
const lump=(()=>{const g=lathe([[.62,0],[.55,.1],[.5,.3],[.47,.55],[.38,.78],[.22,.94],[0,1]],22),q=g.attributes.position;
  for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),a=Math.atan2(z,x),s=1+.07*Math.sin(a*5+y*7)+.05*Math.sin(a*9-y*13);q.setXYZ(i,x*s,y,z*s);}
  g.computeVertexNormals();return g;})();

export const rows=[
  ...areaRegencyPati.rows({ plans, group, pi, white, stone, dark, glass, wood, silver, half, octa, puff, rock, egg, tier, mustaka, flag }),
  ...areaRegencyDemak.rows({ plans, group, pi, white, stone, dark, glass, shingle, wood, steel, silver, octa, onion, tier, mustaka }),
  ...areaRegencyKudus.rows({ group, pi, white, cream, stone, dark, glass, tile, maroon, shingle, brick, clay, pale, bronze, wood, silver, gold, post, disc, half, octa, onion, lancet, tier, mustaka, flag, hall, person, courses }),
  ...areaRegencyJepara.rows({ group, cream, stone, tile, clay, bronze, post, ball, puff, drape, onion, tier, hall, person, gate, rim, crown }),
  ...areaRegencyRembang.rows({ group, pi, white, cream, dark, glass, clay, wood, gold, post, disc, octa, puff, egg, tier, mustaka, flag, person, kufic }),
  ...areaRegencyGrobogan.rows({ group, pi, wood, puff, rock, lump }),
  ...areaRegencyBlora.rows({ group, pi, white, dark, glass })
];
export const stationSites={'ka:CU':'cepuKA'};
