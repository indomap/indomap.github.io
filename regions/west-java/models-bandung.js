import * as areaBandung from './bandung/landmark.js';
import * as areaRegencyBandungBarat from './regency-bandung-barat/landmark.js';
import * as areaRegencyBandung from './regency-bandung/landmark.js';
import * as areaJakartaTimur from '../special-capital-region-of-jakarta/jakarta-timur/landmark.js';
import * as areaRegencyKarawang from './regency-karawang/landmark.js';
import * as areaCimahi from './cimahi/landmark.js';
import * as areaRegencyCianjur from './regency-cianjur/landmark.js';
import * as areaRegencyPurwakarta from './regency-purwakarta/landmark.js';
import * as THREE from 'three';
import { grow, mass, walls } from '../../src/models/state-companies/kit.js';
import { at, local, sign } from '../../src/models/bsd-landmarks.js';
import { footprints } from '../../src/models/district-plans.js';

import { facet, spot, wall } from '../../src/models/area/bogor.js';

// Landmarks of Bandung and the Whoosh stations after photos and satellite
// imagery. Outlines are from OpenStreetMap; most heights are estimates.
export const plans={
  ...areaBandung.plans(),
  ...areaRegencyBandungBarat.plans(),
  ...areaJakartaTimur.plans(),
  ...areaRegencyKarawang.plans(),
  ...areaRegencyBandung.plans(),
  ...areaCimahi.plans(),
  ...areaRegencyCianjur.plans(),
  ...areaRegencyPurwakarta.plans()
};
Object.assign(footprints,plans);

const pi=Math.PI,white=0xf4f2ec,cream=0xece2cc,shingle=0x4c4540,pane=0x3d5663,stone=0xc9c6bb,steel=0xd5dadb;
const drum=new THREE.CylinderGeometry(.5,.5,1,28),post=new THREE.CylinderGeometry(.44,.5,1,10),taper=new THREE.CylinderGeometry(.32,.5,1,12);
const dome=new THREE.SphereGeometry(.5,28,9,0,2*pi,0,pi/2),ball=new THREE.SphereGeometry(.5,12,8),spire=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(pi/4),cone=new THREE.ConeGeometry(.5,1,14);
// Half a barrel along local X, one unit wide and half a unit high.
const barrel=new THREE.CylinderGeometry(.5,.5,1,18,1,false,0,pi).rotateZ(pi/2);

// Gelora Bandung Lautan Api. The ring of a stadium, on a rounded rectangle.
const oval=(a,b,n=56)=>Array.from({length:n},(_,i)=>{const t=i/n*2*pi,c=Math.cos(t),s=Math.sin(t),r=1/Math.pow(Math.abs(c)**2.7+Math.abs(s)**2.7,1/2.7);return [a*r*c,b*r*s];});

// Whoosh stations. The tracks lie 12.6 m up along local X.
const rail=12.6;
function platforms(k,len,out,width){
  // Two platforms on columns beside the girder of the viaduct.
  for(const s of [-1,1]){
    const z=s*(3.75+width/2);
    k.box(0xc7cbc9,0,rail+.38,z,len,1.1,width);k.box(0xe8c33d,0,rail+.95,s*4.25,len,.06,.35);
    k.box(0xaeb6b8,0,rail-1.5,s*(6+width/2),len,2.6,width-4);
    const n=Math.round(len/(k.detail?18:55));
    for(let i=0;i<=n;i++)k.box(0xb3babd,(i/n-.5)*(len-6),(rail-2)/2,s*(4.6+width/2),1.8,rail-2,1.8);
    if(k.detail)k.box(0x8fb0bb,0,rail+1.6,s*(3.6+width),len,1.3,.12);
    if(k.detail)for(let i=0;i<Math.round(len/42);i++)k.box(0x53636b,(i+.5)*42-len/2,rail+1.35,z+s*.6,5,.5,.7);
  }
}
// Long flat canopies on Y columns, as at Karawang, Padalarang and Tegalluar.
function canopies(k,len,width,color=0xeef1f0,y=rail+8.4){
  for(const s of [-1,1]){
    const z=s*(2.6+width/2);
    facet(k,color,[[-len/2,y+1.5,s*2.6],[len/2,y+1.5,s*2.6],[len/2,y,s*(2.6+width)],[-len/2,y,s*(2.6+width)]]);
    facet(k,0xd5dadb,[[-len/2,y+1,s*2.6],[len/2,y+1,s*2.6],[len/2,y-.5,s*(2.6+width)],[-len/2,y-.5,s*(2.6+width)]],[0,-1,0]);
    k.box(0xc8202c,0,y-.1,s*(2.6+width),len,.9,.3);k.box(steel,0,y+1.2,s*2.6,len,.7,.3);
    const n=Math.round(len/(k.detail?16:55));
    for(let i=0;i<=n;i++)k.box(steel,(i/n-.5)*(len-5),(rail+y)/2+.5,z+s*.6,.6,y-rail,.6);
  }
}
// Glass hall between white fins, with a gently arched roof.
function hall(k,p,id,h,{name='',front=0,rise=5,roof=0xe9eceb}={}){
  const path=p.parts[id],[x,z,yaw,w,d]=footprints[id],s=spot(p,x,z,yaw);
  mass(k,path,0,h,{style:'curtain',glass:0x4d7484,wall:white,trim:0xe6e9e8,floor:5.5,bay:5,roof,parapet:0});
  k.shape(barrel,roof,s.x,h,s.z,w+7,rise*2,d+7,s.yaw);
  mass(k,grow(path,3),h-.9,h+.3,{style:'plain',wall:white,roof,parapet:0});
  const f={x:at(s,0,front*d/2)[0],z:at(s,0,front*d/2)[1],yaw:s.yaw+(front<0?pi:0),len:w};
  if(id==='karawangHall'){
    // The canopy stands on splayed white supports in front of the glazing.
    const n=Math.round(w/21);
    for(let j=0;j<n;j++){
      const u=((j+.5)/n-.5)*w;
      const point=(offset,y,out)=>{
        const [a,b]=at(f,u+offset,out);
        return [a,y,b];
      };
      for(const side of [-1,1])k.beam(white,point(0,.3,2),point(side*w/(2*n),h,3),.59);
    }
  }else if(k.detail)for(let i=0;i<=Math.round(w/10);i++)k.frame(f.x,f.z,f.yaw)(0xf3f5f4,(i/Math.round(w/10)-.5)*w,h/2,2,.7,h,3);
  k.frame(f.x,f.z,f.yaw)(0xc8202c,0,h+.2,3.2,w*.5,.7,.5);
  if(name)sign(k,f,name,h-2.6,2.6,'#ffffff',3.8);
  k.frame(f.x,f.z,f.yaw)(0xd3d1c7,0,.12,14,w,.24,26);
}

// Glass bridge from the hall to the platforms.
function link(k,p,id){const [x,z]=footprints[id],[u,v]=local(p,x,z);k.beam(0x7fa3b0,[u,rail+3.4,v],[u,rail+3.4,Math.sign(v)*9],5);}

const wallAt=wall;
const vault=(k,p,x,z,w,l,y,rise,color,yaw=p.angle)=>{const [u,v]=local(p,x,z);k.shape(barrel,color,u,y,v,w,rise*2,l,yaw-p.angle);};

// Malls that fill their plot: a stepped box with light bands and a name.
function mall(k,p,h,{wall:c=0xe7e2d6,band=0xb8452f,roof=0xa9aaa3}={}){
  mass(k,p.path,0,h,{style:'plain',wall:c,roof,parapet:1.6});
  walls(p.path,(a,b,len,x,z,yaw)=>{
    if(len<9)return;
    const f=k.frame(x,z,yaw),n=Math.max(1,Math.round(len/(k.detail?9:24)));
    f(0x4a6875,0,3,.12,len-1,4.6,.3);f(band,0,6.6,.3,len+.2,.9,.6);f(band,0,h-1.4,.3,len+.3,1.2,.6);
    for(let i=0;i<n;i++)f(0x6d8a95,((i+.5)/n-.5)*(len-2),h*.62,.12,len/n*.5,h*.28,.25);
  });
}

const mallAt=(name,x,z,turn,color,opt,h=24)=>(k,p)=>{mall(k,p,h,opt);const f=spot(p,x,z,turn);sign(k,{x:f.x,z:f.z,yaw:f.yaw,len:90},name,h-7,4,color,1.6);};

// Jatiluhur: a curved rock-fill dam 1.2 km long and, in the lake beside it,
// the round tower 90 m across that swallows the flood like a morning glory.
const crestLine=[[-640,-6],[-609.7,-7.2],[-2.3,-32.3],[360.5,-17.1],[571.6,2.3],[640,6]];
const sag=u=>{const i=Math.max(1,crestLine.findIndex(q=>q[0]>=u)),[a,b]=crestLine[i-1],[c,d]=crestLine[i];return b+(d-b)*(u-a)/(c-a);};
const ring=n=>{const lathe=(...q)=>new THREE.LatheGeometry(q.map(([r,y])=>new THREE.Vector2(r,y)),n);
return {deck:lathe([39.6,72.9],[47,72.9],[47,74.4],[39.6,74.4],[39.6,72.9]),base:lathe([46.4,56],[46.4,64.2]),
  sill:lathe([46.4,63.9],[47.7,64.5],[48,65.5],[47.2,66.6],[45.4,67.1],[42.6,66.8]),cone:lathe([42.7,66.85],[36,65.8],[27,63.6],[17,62])};};
const rings=[ring(24),ring(64)];

const orange=0xe08a35;

// Gunung Padang: five terraces of andesite columns along a ridge, the widest
// in the north. Plan and levels follow the 2012 laser survey.
const terrace=[[[-21.8,60.9],[21.8,60.9],[20,33.6],[-22,33.6],5.4],[[-13,22],[15.5,22],[10.2,-3.1],[-11,-3.1],14.8],[[-10.4,-3.1],[9.6,-3.1],[8.8,-21.6],[-8.8,-21.6],15.2],[[-8.8,-21.6],[8.8,-21.6],[8.8,-39.5],[-8.8,-39.5],16.2],[[-8.8,-39.5],[8.8,-39.5],[8.2,-60.9],[-8.2,-60.9],18.4]];
const flank=[[21.8,60.9,4],[20,34,4],[17,32.6,5],[15.5,22,13.4],[10,-3.1,13.6],[8.9,-21.6,14.4],[8.9,-39.5,15.4],[8.8,-41,17],[8.2,-60.9,17],[-8.2,-60.9,17],[-8.8,-41,17],[-8.9,-39.5,15.4],[-9,-21.6,14.4],[-11,-3.1,13.6],[-13,22,13.4],[-15,32.6,5],[-22,34,4],[-21.8,60.9,4]];
const basalt=new THREE.BoxGeometry(),upright=new THREE.CylinderGeometry(.42,.55,1,5);

const bdg='Bandung',whoosh='Kereta cepat Whoosh',cjr='Cianjur, Purwakarta dan Subang';
// Stops whose hall and platforms are drawn here, not by terminals.js.
export const stationSites={'whoosh:halim':'whooshHalim','whoosh:karawang':'whooshKarawang','whoosh:padalarang':'whooshPadalarang','whoosh:tegalluar':'whooshTegalluar','bdg:bandung':'stasiunBdg','ka:CMI':'stasiunCimahi'};
const areaBandungRows=areaBandung.rows({ pi, white, cream, shingle, pane, stone, drum, taper, dome, ball, spire, cone, oval, wallAt, vault, mall, mallAt, bdg });
const areaRegencyBandungBaratRows=areaRegencyBandungBarat.rows({ pi, pane, drum, taper, dome, cone, platforms, canopies, hall, link, bdg, whoosh });
const areaRegencyBandungRows=areaRegencyBandung.rows({ pi, white, drum, platforms, canopies, hall, link, bdg, whoosh });
export const rows=[
  ...areaBandungRows[0],
  ...areaRegencyBandungBaratRows[0],
  ...areaBandungRows[1],
  ...areaRegencyBandungRows[0],
  ...areaRegencyBandungBaratRows[1],
  ...areaBandungRows[2],
  ...areaRegencyBandungBaratRows[2],
  ...areaBandungRows[3],
  ...areaJakartaTimur.rows({ pi, white, steel, rail, platforms, whoosh }),
  ...areaRegencyKarawang.rows({ platforms, canopies, hall, link, whoosh }),
  ...areaRegencyBandungBaratRows[3],
  ...areaRegencyBandungRows[1],
  ...areaCimahi.rows({ pi, white, cream, pane, steel, post, bdg }),
  ...areaRegencyCianjur.rows({ pi, drum, post, ball, spire, terrace, flank, basalt, upright, cjr }),
  ...areaRegencyPurwakarta.rows({ pi, white, drum, post, dome, sag, rings, orange, cjr })
];
