import * as areaTegal from '../../tegal/landmark.js';
import * as areaPekalongan from '../../pekalongan/landmark.js';
import * as areaRegencyBanyumas from '../../regency-banyumas/landmark.js';
import * as areaRegencyCilacap from '../../regency-cilacap/landmark.js';
import * as areaRegencyBrebes from '../../regency-brebes/landmark.js';
import * as areaRegencyTegal from '../../regency-tegal/landmark.js';
import * as areaRegencyPemalang from '../../regency-pemalang/landmark.js';
import * as areaRegencyPekalongan from '../../regency-pekalongan/landmark.js';
import * as areaRegencyPurbalingga from '../../regency-purbalingga/landmark.js';
import * as areaRegencyKebumen from '../../regency-kebumen/landmark.js';
import * as THREE from 'three';
import { at, sign } from '../../../../src/models/bsd-landmarks.js';
import { mass } from '../../../../src/models/state-companies/kit.js';
import { footprints } from '../../../../src/models/district-plans.js';
import { facet, pitched, spot, wall } from '../../../../src/models/area/bogor.js';

// Local frames from OpenStreetMap ways; the lotus tower stands on its node.
// The front of each building faces +z. Dimensions in metres. Heights and
// details above the plans are estimates from photographs.
export const plans={
  ...areaTegal.plans(),
  ...areaPekalongan.plans(),
  ...areaRegencyBanyumas.plans(),
  ...areaRegencyCilacap.plans(),
  ...areaRegencyBrebes.plans(),
  ...areaRegencyTegal.plans(),
  ...areaRegencyPemalang.plans(),
  ...areaRegencyPekalongan.plans(),
  ...areaRegencyPurbalingga.plans(),
  ...areaRegencyKebumen.plans()
};
Object.assign(footprints,plans);
const group='Jawa Tengah Barat',pi=Math.PI,white=0xf5f3ea,cream=0xf0d9a4,stone=0xb5b3a8,dado=0x5a5f63,glass=0x33505f,
  tile=0x66352a,rust=0x582d24,steel=0x6a757d,dark=0x2d3338,red=0xd3262b,blue=0x24418c,wood=0x6a4630;
const post=new THREE.CylinderGeometry(.5,.5,1,14);

// Platform roof on two lines of posts beside the tracks.
function canopy(k,x,z,len,wide,y,color,lines){
  pitched(k,x,z,len,wide,y,1.1,color);
  const n=Math.round(len/(k.detail?9:18));
  for(const v of lines)for(let i=0;i<=n;i++){
    const u=x-len/2+2+i*(len-4)/n;
    k.box(steel,u,y/2,v,.26,y,.26);
    if(k.detail)for(const s of [-1,1])k.beam(steel,[u,y-1.3,v],[u+s*1.3,y,v],.07);
  }
}
const kai=(k,x,y,z,name,h=1.5)=>{
  sign(k,wall(x,z,0,10),'KAI',y,h,'#2b4aa0',.1,-h*2);
  sign(k,wall(x,z,0,10),name,y,h*.86,'#f4f4f2',.1,h*2.1);
};

const lathe=(p,n=20)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n);
const drum=new THREE.CylinderGeometry(.5,.5,1,28),octa=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),ball=new THREE.SphereGeometry(.5,12,8),cone=new THREE.ConeGeometry(.5,1,9),rock=new THREE.DodecahedronGeometry(.5,0),puff=new THREE.IcosahedronGeometry(.5,1);
// Unit profiles: bulbous dome, ribless half dome, finial, lidded water jar.
const onion=lathe([[.38,0],[.47,.12],[.5,.3],[.46,.52],[.34,.72],[.16,.88],[.04,.95],[0,1]]),half=lathe([[.5,0],[.47,.3],[.36,.66],[.18,.92],[0,1]]),
  tip=lathe([[.12,0],[.12,.2],[.4,.32],[.12,.44],[.28,.54],[.08,.64],[0,1]],8),jar=lathe([[.22,0],[.4,.14],[.5,.36],[.36,.56],[.2,.64],[.34,.72],[.36,.78],[.14,.86],[.12,.95],[0,1]],12);
const shapeOf=(points,depth=1)=>new THREE.ExtrudeGeometry(new THREE.Shape(points.map(q=>new THREE.Vector2(...q))),{depth,bevelEnabled:false}).translate(0,0,-depth/2);
const lancet=shapeOf([[-.5,0],[.5,0],[.5,.6],[.36,.78],[.12,.88],[0,1],[-.12,.88],[-.36,.78],[-.5,.6]]);
const lawn=0x77964f,paving=0xc3b8a4,granite=0x5f676a,gilt=0xddb337;

// The same tools in the axes of a building s that stands on a larger site.
function turned(k,s){
  const F=k.frame(s.x,s.z,s.yaw),go=(x,z)=>at(s,x,z);
  const m=Object.create(k.m,{vertex:{value:(x,y,z,...r)=>{const [a,b]=go(x,z);k.m.vertex(a,y,b,...r);}},
    group:{value:{add(o){const [a,b]=go(o.position.x,o.position.z);o.position.x=a;o.position.z=b;o.rotation.y+=s.yaw;k.m.group.add(o);}}}});
  return {...k,m,box:F,frame:(x,z,yaw=0)=>k.frame(...go(x,z),yaw+s.yaw),
    shape:(g,c,x,y,z,w,h,d,yaw=0)=>{const [a,b]=go(x,z);k.shape(g,c,a,y,b,w,h,d,yaw+s.yaw);},
    beam:(c,a,b,r)=>{const [p,q]=[a,b].map(v=>{const [x,z]=go(v[0],v[2]);return [x,v[1],z];});k.beam(c,p,q,r);}};
}
const part=(k,p,key)=>{const [x,z,a]=plans[key];return turned(k,spot(p,x,z,a));};
const flat=(k,path,y0,y1,color,wall=color)=>mass(k,path,y0,y1,{style:'plain',wall,roof:color,parapet:0});
// Paving along a line of [u,v] points, laid as one ribbon.
function trail(k,points,w,y,color){
  const e=points.map((p,i)=>{
    const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l*w/2,(a[0]-b[0])/l*w/2];
    return [[p[0]+n[0],y,p[1]+n[1]],[p[0]-n[0],y,p[1]-n[1]]];
  });
  for(let i=1;i<e.length;i++)facet(k,color,[e[i-1][0],e[i][0],e[i][1],e[i-1][1]]);
}
const arc=(x,z,r,from,to,n=16)=>Array.from({length:n+1},(_,i)=>{const a=from+(to-from)*i/n;return [x+r*Math.sin(a),z+r*Math.cos(a)];});

// Broad shade trees given by their place on the map.
function shade(k,p,list,h=11){
  for(const [x,z] of list){
    const q=spot(p,x,z),s=h*(.85+.3*Math.abs(Math.sin(x*7+z)));
    k.box(0x6b5139,q.x,s*.22,q.z,.65,s*.44,.65);
    k.shape(k.detail?puff:rock,(x+z|0)%2?0x477a3f:0x5a8b45,q.x,s*.62,q.z,s*.95,s*.62,s*.95);
    if(k.detail)k.shape(puff,0x6d9a4d,q.x+s*.22,s*.76,q.z+s*.1,s*.55,s*.42,s*.55);
  }
}
const jets=(k,x,z,y,h,r,n=8)=>{for(let i=0;i<n;i++){const a=i*2*pi/n;const q=(t,e)=>[x+r*t*Math.sin(a),y+h*e,z+r*t*Math.cos(a)];k.beam(0xe8f4f6,q(1,0),q(.86,.8),.05);k.beam(0xe8f4f6,q(.86,.8),q(.7,.95),.05);k.beam(0xe8f4f6,q(.7,.95),q(.55,.1),.05);}};

// Brebes: the shallot monument on its corner, the mosque with twin domes in the west.
const bulb=[...[[2.7,0],[3.7,.8],[4.5,2],[4.95,3.4],[5,4.6],[4.75,5.8],[4.3,6.7],[3.9,7.4]],...[[3.9,7.4],[4.3,6.7],[4.75,5.8],[5,4.6],[4.95,3.4],[4.5,2],[3.7,.8],[2.7,0]].map(([x,y])=>[-x,y])];
// Leaves of the shallot: foot from a to b, tip at (c, top).
const leaves=[[3.9,3.1,3,10.4],[3.1,2.4,2.1,12],[2.4,1.7,1.2,13.4]].map(([a,b,c,t])=>shapeOf([[b,7.4],[a,7.4],[(a+c)/2+.05,8.7+(t-10)*.25],[c,t],[(b+c)/2-.12,8.7+(t-10)*.3]],1));
const stem=shapeOf([[-1.75,7.4],[-1.05,7.4],[0,12],[1.05,7.4],[1.75,7.4],[.5,12.4],[0,15],[-.5,12.4]],1.2),bulbShape=shapeOf(bulb,1.7),mirror=leaves.map(g=>{const h=g.clone().rotateY(pi);return h;});

const gateHalf=shapeOf([[-.5,0],[.42,0],[.5,.3],[.42,.62],[.2,.86],[.02,1],[-.06,.8],[-.3,.62],[-.42,.4]]),normal=(x,z)=>Math.atan2(x,z);

// Kajen: an open Koran within a golden ring, the skate park and the mosque.
const crescent=new THREE.ExtrudeGeometry((()=>{const s=new THREE.Shape().absarc(0,0,5,0,2*pi);s.holes.push(new THREE.Path().absarc(0,.55,3.95,0,2*pi,true));return s;})(),{depth:1.5,bevelEnabled:false,curveSegments:24}).translate(0,0,-.75);

const arch=shapeOf([[-1.85,3.9],[-1.55,3.9],...[1,2,3,4,5,6,7].map(i=>[-1.55*Math.cos(i*pi/8),3.9+1.55*Math.sin(i*pi/8)]),[1.55,3.9],[1.85,3.9],[1.85,5.9],[-1.85,5.9]]);

export const rows=[
  ...areaTegal.rows({ group, pi, white, stone, dado, glass, tile, rust, steel, dark, red, wood, canopy, kai }),
  ...areaPekalongan.rows({ group, pi, white, cream, stone, dark, red, post }),
  ...areaRegencyBanyumas.rows({ group, pi, white, stone, dado, glass, tile, dark, red, post, canopy, kai }),
  ...areaRegencyCilacap.rows({ group, pi, dado, glass, dark, post, canopy }),
  ...areaRegencyBrebes.rows({ group, pi, white, stone, glass, rust, dark, red, wood, drum, octa, onion, tip, lancet, lawn, paving, granite, gilt, turned, part, flat, shade, leaves, stem, bulbShape, mirror, gateHalf, normal }),
  ...areaRegencyTegal.rows({ group, pi, glass, dark, wood, cone, rock, jar, flat, arc }),
  ...areaRegencyPemalang.rows({ group, pi, glass, dark, drum, octa, ball, rock, tip, shapeOf, paving, turned, part, flat, trail, shade, jets }),
  ...areaRegencyPekalongan.rows({ group, pi, white, dark, drum, octa, cone, onion, half, tip, shapeOf, lawn, gilt, turned, part, flat, trail, arc, shade, jets, crescent, arch }),
  ...areaRegencyPurbalingga.rows({ group, pi, dark, post, ball, rock, puff, half, flat }),
  ...areaRegencyKebumen.rows({ pi, white, steel, drum, cone, flat })
];
export const stationSites={'ka:TG':'tegalKA','ka:PWT':'pwtKA','ka:CP':'cilacapKA'};
