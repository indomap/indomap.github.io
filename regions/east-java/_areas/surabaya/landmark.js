import * as areaSurabaya from '../../surabaya/landmark-surabaya.js';
import * as areaRegencySidoarjo from '../../regency-sidoarjo/landmark.js';
import * as areaRegencyMojokerto from '../../regency-mojokerto/landmark.js';
import * as areaRegencyTuban from '../../regency-tuban/landmark.js';
import * as areaRegencyBojonegoro from '../../regency-bojonegoro/landmark.js';
import * as areaRegencyLamongan from '../../regency-lamongan/landmark.js';
import * as areaRegencyJombang from '../../regency-jombang/landmark.js';
import * as areaMojokerto from '../../mojokerto/landmark.js';
import * as THREE from 'three';
import { at } from '../../../../src/models/bsd-landmarks.js';
import { footprints } from '../../../../src/models/district-plans.js';
import { facet, raised, wall } from '../../../../src/models/area/bogor.js';
import * as urbanData from '../../surabaya/landmark.js';

// Local metres from OSM outlines. The old and new Gubeng halls straddle
// the tracks. Keep a separate mask for each so trains can pass between them.
export const plans={
  ...urbanData.plans,
  ...areaSurabaya.plans(),
  ...areaRegencySidoarjo.plans(),
  ...areaRegencyMojokerto.plans(),
  ...areaRegencyTuban.plans(),
  ...areaRegencyBojonegoro.plans(),
  ...areaRegencyLamongan.plans(),
  ...areaRegencyJombang.plans(),
  ...areaMojokerto.plans()
};
Object.assign(footprints,plans);
const group='Surabaya dan Sekitarnya',pi=Math.PI;
const white=0xf7f3e6,cream=0xf1d49c,clay=0x9f4531,slate=0x354555,steel=0x83969e,
  blue=0x22589a,glass=0x31677c,green=0x3c7954,gold=0xdca540,teal=0x168781;
const cyl=new THREE.CylinderGeometry(.5,.5,1,24),tip=new THREE.ConeGeometry(.5,1,12),
  ball=new THREE.SphereGeometry(.5,16,10),bush=new THREE.IcosahedronGeometry(.5,0);

const brick=0xa65238,leafy=0x3f7a3c,jade=0x3b8d84,maroon=0x7a3a40,moss=0x46682f,shell=0xd9572f;
// Round parts with fewer sides for the far model.
const coarse=new Map([[cyl,new THREE.CylinderGeometry(.5,.5,1,8)],[tip,new THREE.ConeGeometry(.5,1,6)],[ball,new THREE.SphereGeometry(.5,8,5)]]);
const thin=draw=>(k,p)=>draw(k.detail?k:{...k,shape:(g,...a)=>k.shape(coarse.get(g)??g,...a)},p);
// Kerbs and paving have to clear the lawn and the asphalt of the map.
const above=(draw,dy)=>thin((k,p)=>draw({...raised(k,dy),tree:k.tree},p));
// The same tools with their origin at x, z and turned by yaw.
function moved(k,x,z,yaw=0){
  const p=(u,v)=>at({x,z,yaw},u,v);
  const m=Object.create(k.m,{vertex:{value:(a,y,b,...r)=>{const [u,v]=p(a,b);k.m.vertex(u,y,v,...r);}}});
  return {...k,m,face:(u,v,a,len)=>wall(...p(u,v),yaw+a,len),box:k.frame(x,z,yaw),frame:(u,v,a=0)=>k.frame(...p(u,v),yaw+a),
    shape(g,c,u,y,v,w,h,d,a=0){const [s,t]=p(u,v);k.shape(g,c,s,y,t,w,h,d,yaw+a);},
    beam(c,a,b,r){const [u,v]=p(a[0],a[2]),[s,t]=p(b[0],b[2]);k.beam(c,[u,a[1],v],[s,b[1],t],r);},
    tree(u,v,h){k.tree(...p(u,v),h);}};
}
// A dome of diamonds; `paint` picks a colour by column and row.
function diamonds(k,x,y,z,r,h,paint,bulge=.06){
  const n=k.detail?16:10,m=k.detail?8:6;
  const q=(i,j)=>{const a=(i+j%2*.5)*2*pi/n,t=j/m,e=r*(Math.cos(t*pi/2)**.8+bulge*Math.sin(t*pi*1.6));return [x+e*Math.sin(a),y+h*t,z+e*Math.cos(a)];};
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const o=j%2,up=q(i+o,j+1);
    facet(k,paint(i,j,0),[q(i,j),q(i+1,j),up],[up[0]-x,.5,up[2]-z]);
    if(j<m-1)facet(k,paint(i,j,1),[q(i+1,j),q(i+1+o,j+1),up],[up[0]-x,.5,up[2]-z]);
  }
  k.shape(tip,gold,x,y+h+r*.2,z,r*.13,r*.7,r*.13);
}
// A chain of rods through the points, thinner towards the end.
function limb(k,c,points,r0,r1=r0){
  for(let i=1;i<points.length;i++)k.beam(c,points[i-1],points[i],r0+(r1-r0)*(i-.5)/(points.length-1));
}

// Crab seen from the front: a claw is [shoulder, elbow, wrist], its fingers bend by `curl`.
function crab(k,{c,belly,claw=c,dark,y,z,s,claws,legs,curl,palm}){
  const {shape,detail}=k,p=(a,m=1)=>[a[0]*s*m,y+a[1]*s,z+a[2]*s];
  shape(ball,c,0,y+.3*s,z,8.4*s,3*s,5.6*s);shape(ball,belly,0,y-.35*s,z+.5*s,7*s,2.2*s,5*s);
  for(const m of [-1,1]){
    k.beam(dark,p([m*.9,.5,2.2]),p([m*1.1,1,2.7]),.16*s);shape(ball,dark,m*1.15*s,y+1.05*s,z+2.7*s,.85*s,.75*s,.8*s);
    for(let i=0;i<(detail?5:0);i++)shape(ball,belly,m*(1.6+i*.55)*s,y+(.5-i*.02)*s,z+(2.5-i*.42)*s,.5*s,.45*s,.6*s);
    limb(k,c,claws.map(a=>p(a,m)),.62*s,.5*s);
    const e=claws.at(-1),[x,h,v]=p(e,m),[a,b,d]=palm;
    shape(ball,claw,x+m*a*.28*s,h+b*.3*s,v,Math.abs(a)*s,Math.abs(b)*s,d*s);
    for(const [q,f] of curl){
      const line=q.map(t=>p([e[0]+t[0],e[1]+t[1],e[2]+t[2]],m));
      limb(k,f?claw:belly,line,.42*s,.1*s);
    }
    for(const leg of k.detail?legs:legs.slice(0,2))limb(k,c,leg.map(t=>p(t,m)),.34*s,.13*s);
  }
}

export const rows=[
  ...urbanData.rows,
  ...areaSurabaya.rows({ group, pi, white, cream, clay, slate, steel, blue, glass, green, gold, teal, cyl, tip, ball, bush }),
  ...areaRegencySidoarjo.rows({ group, pi, white, cream, clay, slate, steel, blue, glass, ball }),
  ...areaRegencyMojokerto.rows({ group, cream, clay, slate }),
  ...areaRegencyTuban.rows({ group, pi, white, gold, cyl, tip, ball, jade, maroon, moss, thin, moved, diamonds, limb, crab }),
  ...areaRegencyBojonegoro.rows({ group, pi, white, cyl, ball, bush, above, moved, diamonds, limb }),
  ...areaRegencyLamongan.rows({ group, pi, ball, shell, thin, moved, limb, crab }),
  ...areaRegencyJombang.rows({ group, pi, white, cyl, bush, leafy, above }),
  ...areaMojokerto.rows({ group, pi, cyl, tip, ball, leafy, above, limb })
];
export const stationSites={'ka:SGU':'gubeng','ka:SBI':'pasarTuri'};
