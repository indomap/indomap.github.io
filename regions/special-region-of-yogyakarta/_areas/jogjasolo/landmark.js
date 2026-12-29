import * as areaYogyakarta from '../../yogyakarta/landmark-jogjasolo.js';
import * as areaRegencySleman from '../../regency-sleman/landmark.js';
import * as areaRegencyKlaten from '../../../central-java/regency-klaten/landmark.js';
import * as areaRegencyKulonProgo from '../../regency-kulon-progo/landmark.js';
import * as areaSurakarta from '../../../central-java/surakarta/landmark-jogjasolo.js';
import * as areaRegencyKaranganyar from '../../../central-java/regency-karanganyar/landmark.js';
import * as areaRegencyBoyolali from '../../../central-java/regency-boyolali/landmark.js';
import * as areaRegencySukoharjo from '../../../central-java/regency-sukoharjo/landmark.js';
import * as areaRegencySragen from '../../../central-java/regency-sragen/landmark.js';
import * as areaRegencyWonogiri from '../../../central-java/regency-wonogiri/landmark.js';
import * as areaRegencyBantul from '../../regency-bantul/landmark.js';
import * as areaRegencyGunungkidul from '../../regency-gunungkidul/landmark.js';
import * as THREE from 'three';
import { at, sign } from '../../../../src/models/bsd-landmarks.js';
import { footprints } from '../../../../src/models/district-plans.js';
import * as soloCity from '../../../central-java/surakarta/landmark.js';
import * as yogyakartaCity from '../../yogyakarta/landmark.js';
import { facet, hipped, pitched, row, spot, wall } from '../../../../src/models/area/bogor.js';

// Landmarks of Yogyakarta and Surakarta. Outlines from OpenStreetMap and satellite
// imagery, +z is the front of each. Most heights are estimates from photographs.
export const plans={
  ...yogyakartaCity.plans,
  ...soloCity.plans,
  ...areaYogyakarta.plans(),
  ...areaRegencySleman.plans(),
  ...areaRegencyKlaten.plans(),
  ...areaRegencyKulonProgo.plans(),
  ...areaSurakarta.plans(),
  ...areaRegencyKaranganyar.plans(),
  ...areaRegencyBoyolali.plans(),
  ...areaRegencySukoharjo.plans(),
  ...areaRegencySragen.plans(),
  ...areaRegencyWonogiri.plans(),
  ...areaRegencyBantul.plans(),
  ...areaRegencyGunungkidul.plans()
};
Object.assign(footprints,plans);

const group='Yogyakarta dan Solo',pi=Math.PI,tau=2*pi,white=0xf5f2ea,tile=0xa34a36,slate=0x57534f,gold=0xd9a93a,dark=0x2f2b28,glass=0x3d5b66,
  stone=0x645f57,ledge=0x7d776b,deep=0x4a4640,green=0x2f6b53,blue=0x3f9fc4,grass=0x75984d,paving=0xc6bfb0;
const V=(a,b)=>new THREE.Vector2(a,b),turned=(points,n)=>new THREE.LatheGeometry(points.map(p=>V(...p)),n);
const drum=new THREE.CylinderGeometry(.5,.5,1,20),octagon=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),pyramid=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4),cone=new THREE.ConeGeometry(.5,1,8).rotateY(pi/8);
const ratna=turned([[.5,0],[.47,.4],[.2,.68],[0,1]],5),bell=turned([[.5,0],[.46,.38],[.28,.6],[.09,.68],[0,1]],7);
const swell=[[.44,0],[.5,.17],[.49,.36],[.42,.56],[.3,.73],[.15,.87],[0,1]],onion=[turned(swell.filter((p,i)=>i%2===0),7),turned(swell,10),turned(swell,24)],rock=new THREE.IcosahedronGeometry(.5,1);
onion.pad=new THREE.SphereGeometry(.5,8,3,0,tau,0,pi/2);const cube=new THREE.BoxGeometry(),disc=new THREE.CylinderGeometry(.5,.5,1,8).rotateX(pi/2),wedge=new THREE.ConeGeometry(.5,1,3);

// A kit in the frame of another plan, so that each building keeps its own axes.
function on(k,p,id){
  const [px,pz,angle]=plans[id],s=spot(p,px,pz,angle),q=(x,z)=>at(s,x,z),m=Object.create(k.m);
  m.vertex=(x,y,z,...r)=>{const [a,b]=q(x,z);k.m.vertex(a,y,b,...r);};
  m.shape=(geo,c,x,y,z,w,h,d,yaw=0,...r)=>{const [a,b]=q(x,z);k.m.shape(geo,c,a,y,b,w,h,d,yaw+s.yaw,...r);};
  m.frame=(x,z,yaw,lit)=>{const [a,b]=q(x,z);return k.m.frame(a,b,yaw+s.yaw,lit);};
  m.group={add(o){const [a,b]=q(o.position.x,o.position.z);o.position.x=a;o.position.z=b;o.rotation.y+=s.yaw;k.m.group.add(o);}};
  return {...k,m,frame:m.frame,shape:m.shape,box:m.frame(0,0,0),tree:(x,z,h)=>k.tree(...q(x,z),h),
    beam(c,a,b,r){const [i,j]=q(a[0],a[2]),[e,f]=q(b[0],b[2]);k.beam(c,[i,a[1],j],[e,b[1],f],r);}};
}
const water=(k,x,z,w,d,y=.5)=>k.m.shape(cube,0x2f8f93,x,y,z,w,.2,d,0,true);
const range=(n,f)=>{for(let i=0;i<n;i++)f(i);};
const both=f=>{f(-1);f(1);};

// Javanese roof: a flat skirt around a steep crown, on open posts or walls.
function joglo(k,x,z,w,d,y,crown,color,{skirt=.5,low=1.6,post=0x4d3527,walls,floor=.6,over=1,gap=.55,rim=0xe9e2d0}={}){
  const a=Math.min(w,d)/2+over,cut=a*skirt,w1=w+2*over-2*cut,d1=d+2*over-2*cut;
  k.box(0x8f887b,x,floor/2,z,w,floor,d);
  hipped(k,x,z,w,d,y,low,color,{over,cut:skirt,eave:rim});
  k.box(rim,x,y+low+gap/2-.1,z,w1-.5,gap+.3,d1-.5);
  hipped(k,x,z,w1,d1,y+low+gap,crown,color,{over:.25,eave:rim});
  if(walls){k.box(walls,x,y/2,z,w-1,y,d-1);return;}
  for(const [u,v,s,top] of [[w-1.2,d-1.2,k.detail?4.4:12,y+.15],[w1-1.6,d1-1.6,k.detail?5:14,y+low]]){
    const n=Math.max(1,Math.round(u/s)),m=Math.max(1,Math.round(v/s));
    range(n+1,i=>both(e=>k.box(post,x+(i/n-.5)*u,(top+floor)/2,z+e*v/2,.34,top-floor,.34)));
    range(m-1,i=>both(e=>k.box(post,x+e*u/2,(top+floor)/2,z+((i+1)/m-.5)*v,.34,top-floor,.34)));
  }
}
const hall=(k,x,z,w,d,y,rise,wallColor,roof,n=Math.round(w/4),o={})=>{
  k.box(wallColor,x,y/2,z,w,y,d);hipped(k,x,z,w,d,y,rise,roof,{over:1,...o});
  for(const yaw of [0,pi])row(k,wall(x,z+(yaw?-1:1)*d/2,yaw,w),n,.5,1.5,y*.58,{color:glass});
};
const gableFront=(k,x,z,w,y,rise,color,depth=.5)=>{
  for(const s of [1,-1])facet(k,color,[[x-w/2,y,z+s*depth/2],[x+w/2,y,z+s*depth/2],[x,y+rise,z+s*depth/2]],[0,0,s]);
  both(s=>facet(k,color,[[x+s*w/2,y,z-depth/2],[x+s*w/2,y,z+depth/2],[x,y+rise,z+depth/2],[x,y+rise,z-depth/2]],[s,1,0]));
};

// Roof over a platform: posts stand on the platform between the tracks.
function canopy(k,z,x0,x1,w,y,color,slope=0,posts=[0]){
  const x=(x0+x1)/2,l=x1-x0,yaw=-Math.atan2(slope,l),n=Math.round(l/(k.detail?10:26));
  pitched(k,x,z,l,w,y,.9,color,yaw);
  for(const v of posts){
    k.frame(x,z+v,yaw)(0x9a9d9b,0,.35,0,l,.7,2.4);if(k.detail)both(s=>k.frame(x,z+v,yaw)(0xe4b63c,0,.72,s*.95,l-1,.06,.22));
    range(n+1,i=>{const u=x0+1.5+i*(l-3)/n;k.box(0x5d6a6c,u,(y+.6)/2,z+v+((u-x)/l)*slope,.26,y-.6,.26);});
  }
}
const kai=(k,x,z,y,name,h,color,u)=>{sign(k,wall(x,z,0,20),'KAI',y,h,'#2b4aa0',.1,-u);sign(k,wall(x,z,0,20),name,y,h*.86,color,.1,h*1.1);};

// Tier with stepped corners, as the ground plan of the temples.
function cross(k,c,x,y,z,w,h){
  if(!k.detail){k.box(c,x,y+h/2,z,w*.86,h,w*.86);return;}
  k.box(c,x,y+h/2,z,w,h,w*.56);k.box(c,x,y+h/2,z,w*.56,h,w);if(w>4)k.box(c,x,y+h/2-.04,z,w*.8,h,w*.8);
}

// Five faces of a block, for ruins seen from afar.
const plinth=(k,c,x,z,w,h,d=w)=>{const p=(a,b,y)=>[x+a*w/2,y,z+b*d/2];facet(k,c,[p(-1,-1,h),p(1,-1,h),p(1,1,h),p(-1,1,h)]);both(s=>{facet(k,c,[p(-1,s,0),p(1,s,0),p(1,s,h),p(-1,s,h)],[0,0,s]);facet(k,c,[p(s,-1,0),p(s,1,0),p(s,1,h),p(s,-1,h)],[s,0,0]);});};
const chance=(i,j,s=1)=>{const q=Math.sin(i*12.9+j*78.2+s*37.7)*43758.5;return q-Math.floor(q);};

const flat=(k,a,b,w,y,c)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/l*w/2,z=(b[0]-a[0])/l*w/2;facet(k,c,[[a[0]+x,y,a[1]+z],[b[0]+x,y,b[1]+z],[b[0]-x,y,b[1]-z],[a[0]-x,y,a[1]-z]]);};

// The same kit, but `ground` too answers in the frame of the other plan.
function onGround(k,p,id){const [x,z,t]=plans[id],s=spot(p,x,z,t);return {...on(k,p,id),ground:(u,v)=>k.ground(...at(s,u,v))};}
// A straight strip from a to b: covered walks, bridges, walls.
const lane=(k,a,b,w,y,h,c)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);k.frame((a[0]+b[0])/2,(a[1]+b[1])/2,-Math.atan2(b[1]-a[1],b[0]-a[0]))(c,0,y,0,l,h,w);return l;};

const pond=(k,points,y,c=0x1d6b7c)=>{const m=k.m,n=m.next,[a,b,e]=points,up=(b[1]-a[1])*(e[0]-a[0])-(b[0]-a[0])*(e[1]-a[1])>0;m.c.setHex(c);for(const [u,v] of points)m.vertex(u,y,v,u,v,4);for(let i=2;i<points.length;i++)up?m.indices.push(n,n+i-1,n+i):m.indices.push(n,n+i,n+i-1);};
// Letters that lie on a slope, `tilt` back from upright.
const lay=(k,text,x,y,z,h,yaw,tilt,color)=>sign({...k,m:{group:{add(o){o.rotation.order='YXZ';o.rotation.x=-tilt;k.m.group.add(o);}}}},wall(x,z,yaw,1),text,y,h,color,0);

const range2=(n,f)=>Array.from({length:n},(_,i)=>f(i));

const areaRegencySlemanRows=areaRegencySleman.rows({ group, pi, dark, stone, ledge, deep, ratna, range, both, cross, plinth, chance });
export const rows=[
  ...areaYogyakarta.rows({ group, pi, tau, white, tile, slate, gold, dark, glass, green, grass, paving, drum, octagon, cone, ratna, rock, disc, on, water, range, both, joglo, hall, gableFront, canopy }),
  ...areaRegencySlemanRows[0],
  ...areaRegencyKlaten.rows({ group, pi, dark, stone, ledge, deep, ratna, bell, rock, range, both, cross, plinth, chance }),
  ...areaRegencySlemanRows[1],
  ...areaRegencyKulonProgo.rows({ group, pi, white, drum, octagon, onion, on, range, both, flat }),
  ...areaSurakarta.rows({ plans, group, pi, tau, white, gold, dark, glass, blue, drum, octagon, ratna, bell, onion, rock, cube, on, range, both, joglo, hall, gableFront, canopy, kai }),
  ...areaRegencyKaranganyar.rows({ group, pi, dark, ledge, paving, drum, cone, ratna, rock, wedge, range, both }),
  ...areaRegencyBoyolali.rows({ group, pi, white, gold, disc, on, range, both, flat, lane }),
  ...areaRegencySukoharjo.rows({ group, pi, tau, white, gold, drum, octagon, onion, rock, range, both }),
  ...areaRegencySragen.rows({ group, pi, tau, white, drum, on, range, both, lane }),
  ...areaRegencyWonogiri.rows({ group, pi, tau, white, glass, drum, disc, range, both, onGround, lane, lay, range2 }),
  ...areaRegencyBantul.rows({ group, gold, pyramid, cone, rock, disc, range, both, onGround, lane, range2 }),
  ...areaRegencyGunungkidul.rows({ group, pi, glass, cone, rock, range, both, chance, onGround, pond }),
  ...yogyakartaCity.rows,
  ...soloCity.rows
];
export const stationSites={'ka:YK':'yogyaKA','ka:SLO':'soloBalapan'};
