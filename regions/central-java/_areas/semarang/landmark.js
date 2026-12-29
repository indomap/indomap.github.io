import * as areaSemarang from '../../semarang/landmark-semarang.js';
import * as areaRegencyMagelang from '../../regency-magelang/landmark.js';
import * as areaRegencyBanjarnegara from '../../regency-banjarnegara/landmark.js';
import * as areaRegencyBatang from '../../regency-batang/landmark.js';
import * as areaRegencyKendal from '../../regency-kendal/landmark.js';
import * as areaRegencySemarang from '../../regency-semarang/landmark.js';
import * as areaSalatiga from '../../salatiga/landmark.js';
import * as areaMagelang from '../../magelang/landmark.js';
import * as areaRegencyTemanggung from '../../regency-temanggung/landmark.js';
import * as areaRegencyWonosobo from '../../regency-wonosobo/landmark.js';
import * as areaRegencyPurworejo from '../../regency-purworejo/landmark.js';
import * as THREE from 'three';

import { mass, vec } from '../../../../src/models/state-companies/kit.js';
import { footprints } from '../../../../src/models/district-plans.js';
import { spot } from '../../../../src/models/area/bogor.js';
import * as urbanData from '../../semarang/landmark.js';

// Local frames from OpenStreetMap ways, checked against satellite imagery. The
// front of each building faces +z. Dimensions in metres. Heights and details
// above the plans are estimates from photographs unless a comment says so.
export const plans={
  ...urbanData.plans,
  ...areaSemarang.plans(),
  ...areaRegencyMagelang.plans(),
  ...areaRegencyBanjarnegara.plans(),
  ...areaRegencyBatang.plans(),
  ...areaRegencyKendal.plans(),
  ...areaRegencySemarang.plans(),
  ...areaSalatiga.plans(),
  ...areaMagelang.plans(),
  ...areaRegencyTemanggung.plans(),
  ...areaRegencyWonosobo.plans(),
  ...areaRegencyPurworejo.plans()
};
// Other buildings of a complex, in the frame of its main plan.
const part=(id,base,...ring)=>plans[id]=[...plans[base].slice(0,6),[ring]];
part('lawangB','lawangSewu',-21.8,-40.1,-17,-35.7,35.7,-93.3,18.6,-109.2,-38.6,-46.7,-26.3,-35.2);
part('lawangC','lawangSewu',43.6,-47.7,25.3,-66.2,15.5,-56.3,33.8,-37.8);
part('lawangD','lawangSewu',46.8,-64.4,44.4,-81.8,34.1,-80.4,36.5,-63);
part('lawangE','lawangSewu',-42.9,-49.5,-59.7,-29.3,-52.5,-23.2,-35.7,-43.5);
part('lawangF','lawangSewu',.1,27.7,9.7,27.1,9.2,18.9,6.8,16.9,8.9,14.3,8.4,2.3,5.2,.5,1.5,.8,-1.2,2.8,-.5,15.3,1.8,17.2,-.3,19.7);
part('spkSide','samPooKong',23.1,-60.3,2.9,-49.1,12,-32.7,32.2,-43.9);
part('spkMid','samPooKong',8.6,-28.5,16.8,-18,2.6,-10.8,-5.4,-22.2);
part('spkGate','samPooKong',52.7,27.2,26.1,39.8,27.4,42.7,23.9,44.3,21.9,44,25.2,50.7,26,48.8,29.6,47.1,31.7,51.6,26.2,53.1,29.2,59.4,30.2,57.5,33.7,55.9,34.3,57,60.9,44.3,56.5,35.1,63.4,32.9,60.6,27.1,60.2,26.3,54.1,30.2);
part('spkHall','samPooKong',71.9,-9.8,83.8,8.8,95,1.7,83.2,-16.9);
part('spkSouth','samPooKong',-53.7,31.5,-48.1,48.5,-45.6,47.7,-44.5,51.3,-36.5,48.7,-37.6,45.1,-35.4,44.4,-36.7,40.7,-35,40.2,-38,31.3,-39.6,31.8,-41,27.4,-43.2,28.2,-44.4,24.7,-52.6,27.3,-51.4,30.8);
part('majtS','majt',-33.2,-88.5,-59.3,-88.1,-57.3,8.6,-31.2,8.3);
part('majtN','majt',46.1,-87.9,45.9,11.1,70.6,11.3,70.8,-87.7);
part('majtTower','majt',-62.4,122.6,-64.9,125.8,-65.8,129.8,-64.8,133.7,-62.3,136.9,-58.6,138.6,-54.6,138.6,-51,136.9,-48.5,133.7,-47.6,129.8,-48.5,125.8,-51,122.5,-54.7,120.7,-58.8,120.7);
part('tawangPeron','tawang',-55.3,-46.8,-55.3,-15.2,82.8,-15.2,82.8,-46.8);
part('srgBridges','srgTerminal',-69,-77,-69,-53.5,51,-53.5,51,-77);
part('srgMoat','srgTerminal',-56,51,-56,61.5,56,61.5,56,51);
part('dieng2','arjunaDieng',-29.2,5.3,-29.2,10.6,-23.8,10.6,-23.8,5.3);
part('dieng3','arjunaDieng',-2.4,-3.6,-2.4,3.2,27.8,3.2,27.8,-3.6);
part('dieng4','arjunaDieng',8.6,6.6,8.6,10.4,13,10.4,13,6.6);
part('dieng5','arjunaDieng',9.2,-12.6,9.2,-9,13.7,-9,13.7,-12.6);
part('kendalField','alunKendal',-53.5,133.5,-46.8,237,-93.4,238,-97,137.5);
part('kendalGarden','alunKendal',-60.5,77,-52,85,-52,122,-85,124,-84.5,86);
part('songo2','gedongSongo',82,-90,104,-90,104,-68,82,-68);
part('songo4','gedongSongo',22,200,46,200,46,224,22,224);
part('songo5','gedongSongo',240,189,262,189,262,211,240,211);
part('songo1','gedongSongo',399,-301,420,-301,420,-280,399,-280);
part('ambDepot','museumAmbarawa',29.5,28,53.5,25,56,49,32,52);
part('ambTable','museumAmbarawa',-66,-34,-47,-34,-47,-17,-66,-17);
part('ambLawn','museumAmbarawa',76,-9,122,-9,122,4,76,4);
part('ambShed','museumAmbarawa',22,-36,118,-37,118,-30,22,-29);
part('masjidTmg','alunTemanggung',-133.5,20,-88,12.5,-81.5,49,-127,57);
part('pengilon','telagaWarna',232,231,219,251,184,256,134,249,116,237,59,240,15,226,-15,204,-23,157,-31,155,-36,134,-29,116,-8,111,6,117,37,83,70,30,103,11,172,99,212,130,231,129,245,181);
part('peronKTA','kutoarjoKA',-91,-6.6,61.5,-6.6,61.5,-22.3,-2,-22.3,-2,-15,-91,-15);
part('peronKTAb','kutoarjoKA',61.5,-6.6,121,-6.6,121,-15,61.5,-15);
part('ayamKafe','gerejaAyam',-8,-44,8,-44,8,-27,-8,-27);
part('ayamPondok','gerejaAyam',-28,-43,-9,-43,-9,-21,-28,-21);
part('ayamPlaza','gerejaAyam',-14,26,14,26,11,42,0,46,-11,42);
part('ayamJalan','gerejaAyam',-14,-22,-8.8,-22,-8.8,9,-7.8,26,-14,26);
part('salaField','lapPancasila',-122,-41,-10,-41,-4,-16,-11,-16,-11,16,-6,16,-10,33,-122,33);
Object.assign(footprints,plans);

const group='Semarang dan Kedu',pi=Math.PI,white=0xf4f1e8,glass=0x33505f,dark=0x2a3034,steel=0x6a757d,stone=0x8d877b,
  tile=0xa04a33,rust=0x7d3f2d,red=0xc4262e,andesite=0x6b675f,pale=0x89857b,deep=0x4b4843,black=0x1f1e1d;
const post=new THREE.CylinderGeometry(.5,.5,1,12),octagon=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),cone=new THREE.ConeGeometry(.5,1,8).rotateY(pi/8),
  spike=new THREE.ConeGeometry(.5,1,4,1,true).rotateY(pi/4),leaf=new THREE.IcosahedronGeometry(.5,1),half=new THREE.SphereGeometry(.5,28,10,0,2*pi,0,pi/2),disc=new THREE.CylinderGeometry(.5,.5,1,20).rotateX(pi/2);
const stub=new THREE.CylinderGeometry(.5,.5,1,6);
const lathe=(points,n)=>new THREE.LatheGeometry(points.map(p=>new THREE.Vector2(...p)),n);
const bulb=lathe([[.46,0],[.5,.22],[.47,.45],[.36,.68],[.17,.88],[0,1]],14);
const bell=lathe([[.5,0],[.5,.09],[.42,.13],[.42,.34],[.33,.49],[.16,.56],[.15,.67],[.08,.7],[.05,1]],8),bellFar=new THREE.CylinderGeometry(.1,.5,1,5,1,true).translate(0,.5,0);

// The kit moved to a point and turned, so a part can be drawn around its own origin.
// From far away it leaves out what is small or thin.
const fine=(...size)=>{const [a,b,c]=size.map(Math.abs).sort((p,q)=>p-q);return b<.45||c<1.9||a+b<1;};
function turned(k,x,z,yaw=0,y=0){
  const m=k.m,c=Math.cos(yaw),s=Math.sin(yaw),X=(a,b)=>x+a*c+b*s,Z=(a,b)=>z-a*s+b*c;
  const far=!k.detail&&!k.small,shape=(geo,color,a,h,b,w,t,d,r=0,...rest)=>far&&geo.attributes.position.count<200&&fine(w,t,d)||m.shape(far&&(geo===post||geo===octagon)?stub:geo,color,X(a,b),h+y,Z(a,b),w,t,d,r+yaw,...rest);
  const frame=(a,b,r=0,lit)=>{const f=m.frame(X(a,b),Z(a,b),r+yaw,lit);return (color,u,h,o,...size)=>far&&fine(...size)||f(color,u,h+y,o,...size);};
  const own={get next(){return m.next;},indices:m.indices,c:m.c,shape,frame,vertex:(a,h,b,...rest)=>m.vertex(X(a,b),h+y,Z(a,b),...rest),
    group:{add(o){const {x:a,z:b}=o.position;o.position.set(X(a,b),o.position.y+y,Z(a,b));o.rotation.y+=yaw;m.group.add(o);}}};
  return {m:own,detail:k.detail,small:k.small,frame,box:frame(0,0),shape:(geo,color,a,h,b,w,t,d,r)=>shape(geo,color,a,h,b,w,t,d,r),
    beam:(color,a,b,r)=>far&&r<.5||k.beam(color,[X(a[0],a[2]),a[1]+y,Z(a[0],a[2])],[X(b[0],b[2]),b[1]+y,Z(b[0],b[2])],r)};
}
const around=(k,n,draw)=>{for(let i=0;i<n;i++)draw(turned(k,0,0,i*2*pi/n),i);};
const ngon=(x,z,r,n=8,from=pi/n)=>vec(Array.from({length:n},(_,i)=>[x+r*Math.cos(from+i*2*pi/n),z+r*Math.sin(from+i*2*pi/n)]));
const plain=(k,path,a,b,color,roof=color)=>mass(k,path,a,b,{style:'plain',wall:color,roof,parapet:0});

// Borobudur. Every terrace follows its mapped outline: [x1,z1,x2,z2,x3] are the
// steps of one corner, then the floor height. Counts of niches and stupas are the
// real ones; the hidden hill is left out.
const terraces=[[61,24.6,57.4,41.8,54,1.7],[59.4,23.8,55.8,40.8,52.4,4],[49.2,12.9,45.4,29,42.3,7,26],[45,9,41.5,26.5,38.8,10.8,26],[41.2,5.5,38,22,35.2,14.2,22],[37.5,3.4,34.4,18,31.3,17.4,18],[30.8,14.6,29,21,27.3,20.2,16]];
const mandala=([a,b,c,d,e])=>vec([0,1,2,3].flatMap(i=>[[a,-b],[a,b],[c,b],[c,d],[e,d],[e,e],[d,e],[d,c],[b,c]].map(([x,z])=>i%2?i===1?[-z,x]:[z,-x]:i?[-x,-z]:[x,z])));

// Stone stair in front of a wall that looks to +z.
const stair=(k,x,z,w,n,y,run=.32)=>{for(let i=0;i<n;i++)k.box(i%2?pale:0x7a756b,x,y*(i+.5)/n,z+(n-i)*run/2,w,y/n+.02,(n-i)*run);};
// Square temple body on [width, depth, height, colour] courses, returns its top.
function courses(k,y,list,x=0,z=0){
  for(const [w,d,h,color=andesite] of list){k.box(color,x,y+h/2,z,w,h,d);y+=h;}
  return y;
}
const stupa=(k,x,y,z,w,h)=>k.shape(k.detail?bell:bellFar,0x57534c,x,y,z,w,h,w);

// Gereja Ayam on Bukit Rhema, a house of prayer in the form of a dove. Its plan
// and colours follow satellite imagery and photographs, its heights are estimates.
const shade=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),Math.min(1,Math.max(0,t))).getHex();
const grain=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v);};

const site=draw=>(k,p)=>draw(k.detail?k:turned(k,0,0),p);

// Tapered round parts, any number of sides, from one height to another.
const cyls={},tube=(k,c,x,z,y0,y1,r0,r1=r0,n=k.detail?20:9)=>{const t=+(r1/r0).toFixed(2);k.shape(cyls[t+'/'+n]??=new THREE.CylinderGeometry(t/2,.5,1,n),c,x,(y0+y1)/2,z,2*r0,y1-y0,2*r0);};
const lump=new THREE.OctahedronGeometry(.5),barrel=new THREE.CylinderGeometry(.5,.5,1,14).rotateZ(pi/2),greens=[0x3a7241,0x4f7f3c,0x2f6238,0x628f48],lawn=0x7fa352,mixed=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),t).getHex();
const tree=(k,x,z,h,y=0)=>{k.box(0x694839,x,y+h*.25,z,.6,h*.5,.6);k.shape(k.detail?leaf:lump,greens[Math.abs(Math.round(x*7+z*3))%4],x,y+h*.66,z,h*.9,h*.7,h*.85);};
const local=(p,x,z)=>{const s=spot(p,x,z);return [s.x,s.z];};
const person=(k,c,x,y,z,h=1.9)=>{k.box(c,x,y+h*.42,z,h*.3,h*.84,h*.2);k.shape(leaf,c,x,y+h*.92,z,h*.17,h*.2,h*.17);};

// Gedong Songo: small towers on five terraces of the slope. `tiers` counts what
// is left of the roof, which repeats the cell in small with corner turrets.
const warm=0x857a66,sand1=0xa3977f;

const curl=new THREE.TorusGeometry(.4,.12,5,12,4.6);

export const rows=[
  ...areaSemarang.rows({ group, pi, white, glass, dark, steel, tile, rust, red, black, post, octagon, cone, spike, leaf, half, disc, lathe, bulb, turned, around, ngon, plain, site }),
  ...areaRegencyMagelang.rows({ group, pi, andesite, pale, deep, black, cone, spike, leaf, disc, lathe, bell, bellFar, turned, around, plain, terraces, mandala, stair, courses, stupa, shade, grain, site, lump, greens, person }),
  ...areaRegencyBanjarnegara.rows({ group, pi, andesite, pale, deep, black, turned, around, stair, courses }),
  ...areaRegencyBatang.rows({ group, pi, glass, steel, spike, turned, site, tube }),
  ...areaRegencyKendal.rows({ group, pi, white, dark, steel, red, spike, leaf, half, disc, bulb, turned, around, plain, site, tube, lawn, tree, person }),
  ...areaRegencySemarang.rows({ group, pi, white, dark, red, deep, black, cone, spike, leaf, disc, bell, bellFar, turned, around, plain, stair, courses, site, tube, barrel, warm, sand1 }),
  ...areaSalatiga.rows({ group, pi, steel, disc, turned, plain, site, cyls, tube, lawn, tree, person, curl }),
  ...areaMagelang.rows({ group, pi, red, turned, around, tube }),
  ...areaRegencyTemanggung.rows({ group, pi, white, glass, dark, leaf, disc, bulb, turned, around, plain, site, tube, lump, greens }),
  ...areaRegencyWonosobo.rows({ group, cone, leaf, lump, greens, mixed }),
  ...areaRegencyPurworejo.rows({ group, pi, white, glass, dark, half, turned, site, tube }),
  ...urbanData.rows
];
export const stationSites={...urbanData.stationSites,'ka:SMT':'tawang','ka:KTA':'kutoarjoKA'};
