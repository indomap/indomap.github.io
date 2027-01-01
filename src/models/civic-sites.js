import * as THREE from 'three';
import {gable,hip,trapeze} from './roofs.js';
import {mass,rect} from './state-companies/kit.js';

const white=0xf6f2e8,glass=0x34637b,red=0xab4932,stone=0xada896,wood=0x73422b,steel=0x424d58;
const sides=[-1,1],drum=new THREE.CylinderGeometry(.5,.5,1,28);
const cone=new THREE.ConeGeometry(.5,1,32),ring=new THREE.TorusGeometry(.5,.012,4,36).rotateX(Math.PI/2);
const kite=new THREE.OctahedronGeometry(.5);
const plane=new THREE.SphereGeometry(.5,12,8);
const plot=(x,z,w,d)=>(u,v)=>Math.abs(u-x)<w/2&&Math.abs(v-z)<d/2;

function portico(k,w,z,h,n){
  k.box(white,0,.52,z,w,1.04,4);
  for(let i=0;i<n;i++){
    const x=(w-1)*(i/(n-1)-.5);
    k.shape(drum,white,x,h/2,z+1.5,.47,h,.47);
    for(const y of [1,h-.36])k.box(white,x,y,z+1.5,.8,.55,.8);
  }
  k.box(white,0,h,z,w+.8,.55,4.8);
  for(let i=0;i<5;i++)k.box(stone,0,.1*(5-i),z+2+i*.42,w*.52,.2*(5-i),.45);
}

function purna(k){
  // Central tumpeng and eight satellite galleries on a radial podium.
  const green=0x347568;
  k.shape(drum,white,0,2,0,125,4,125);
  for(let i=0;i<=8;i++){
    const a=i*Math.PI/4,x=i?50*Math.sin(a):0,z=i?50*Math.cos(a):0,w=i?29:69,h=i?20:42;
    k.shape(drum,green,x,6,z,w,5,w);
    k.shape(cone,white,x,8+h/2,z,w+2,h,w+2);
    for(let j=1;j<=3;j++){
      const d=(w+2)*(1-j*.21);
      k.shape(drum,green,x,8+h*j*.21,z,d+.6,.45,d+.6);
    }
    k.shape(cone,0xd3a54c,x,8+h,z,1.8,6,1.8);
    if(!i&&k.detail)for(let j=0;j<24;j++){
      const t=j*Math.PI/12;
      k.beam(0xb4bdb4,[36*Math.sin(t),8,36*Math.cos(t)],[0,50,0],.2);
    }
    if(k.detail)for(let j=0;j<16;j++){
      const t=j*Math.PI/8;
      k.beam(white,[x+Math.sin(t)*w/2,4,z+Math.cos(t)*w/2],[x+Math.sin(t)*w/2,8,z+Math.cos(t)*w/2],.36);
    }
  }
  k.box(white,0,3,66,25,6,9);
  k.text('PURNA BHAKTI PERTIWI',0,4,70.6,21);
}
function satriamandala(k){
  k.building(0,-13,58,20,7,white,red);
  for(const s of sides)k.building(s*26,1,10,22,5,white,red);
  portico(k,17,-1,6,6);
  k.text('SATRIA MANDALA',0,6.2,1.6,13,0,'#ae3426');
  // Outdoor collection, swept wings and separate tailplane.
  k.shape(drum,stone,-12,.4,16,19,.8,19);
  k.shape(plane,0x599398,-12,3,16,2.6,2.7,19);
  k.shape(plane,0x264256,-12,4.1,20,1.6,1.3,4.8);
  for(const s of sides){
    const wing=k.frame(-12+4*s,15,-s*.43);
    wing(0x649798,0,2.8,0,10,.5,4);
    k.shape(plane,steel,-12+s*6,2,14,1,1,5);
    k.box(steel,-12+2*s,1.3,17,.6,2.6,.8);
  }
  k.box(steel,-12,4.6,8,.38,4,3);
  k.box(white,-12,4,9,7,.34,2);
  for(const z of [12,22]){
    k.box(0x536039,12,1.4,z,4,2,7);
    for(const s of sides)k.box(steel,12+s*2,.85,z,1,1.7,7);
    k.shape(drum,0x677346,12,2.9,z,3.5,1.3,3.5);
    k.beam(0x465333,[12,3,z],[9,3.7,z+5],.22);
  }
}
function textile(k){
  k.building(0,-3,25,41,5.6,white,red);
  portico(k,21,19.5,6,8);
  k.shape(gable,red,0,6.2,18,22,3.6,9);
  for(const s of sides)for(let i=0;i<6;i++)k.box(0x41756a,s*12.54,3.2,i*6-18,.24,3,2);
}
function youth(k){
  k.building(0,-1,30,13,4.5,white,red);
  portico(k,13,6,4.6,6);
  k.box(0x31513f,0,2.4,5.64,3,4,.18);
  k.beam(steel,[0,0,10],[0,10,10],.07);
  k.box(red,1,9.65,10,2,.65,.07);
  k.box(white,1,9,10,2,.65,.07);
}
function kites(k){
  k.box(stone,0,.38,0,23,.76,21);
  for(let i=-2;i<=2;i++)for(const s of sides)k.box(wood,i*5,2.6,s*9,.5,5,.5);
  k.box(wood,0,2.5,-2,17,5,12);
  k.shape(trapeze,red,0,6,0,25,3,23);
  k.shape(hip,0x763c2b,0,10,0,14,6,13);
  for(let i=-2;i<=2;i++){
    const x=i*4.6;
    k.shape(kite,[0xf6ba3c,0xd53a4c,0x268c97,0xea7845,0x638dc2][i+2],x,3.45,9.4,2.2,2.8,.3);
    k.beam(white,[x,2,9.4],[x+.48,1.2,9.4],.045);
  }
}
function inscriptions(k){
  for(const s of sides){
    k.building(s*12,15,15,7,4.6,white,red);
    for(let i=0;i<5;i++)k.box(steel,s*(6+i*3),2.4,18.6,1.8,3,.2);
    for(let i=0;i<12;i++){
      const x=s*(5+8*(i%3)),z=7-6*Math.floor(i/3);
      k.box(stone,x,.5,z,3,1,4);
      k.box(white,x,1.6,z,2,1.5,2);
      if(i%3)k.shape(hip,stone,x,3.8,z,1.8,3.6,1.8);
      else {k.box(white,x,3.4,z,.38,2.6,.4);k.box(white,x,4,z,2,.4,.4);}
    }
  }
  portico(k,9,17,6,4);
  k.shape(gable,white,0,6.3,17,10,2.4,6);
  k.text('TAMAN PRASASTI',0,6,19.6,8,0,'#26282a');
}
function theatre(k){
  k.building(0,-4,44,18,11,0xce836d,red);
  k.box(0xe9a39b,0,4.6,8,43,9.2,8);
  k.box(0xffd4bb,0,6,11,19,12,3);
  k.shape(gable,red,0,12,10,21,4,8);
  for(let i=-2;i<=2;i++)k.box(0x633537,i*3,2.6,12.65,2.3,5,.3);
  k.box(white,0,5.5,13,19,.5,4);
  k.shape(kite,0xc49138,0,10,12.9,3,3,.5);
  k.text('MISS TJITJIH',0,7.4,12.8,12,0,'#783237');
}
function garden(k){
  k.lake(0,-8,72,43);
  k.box(wood,0,1.3,14,44,.6,5);
  k.box(wood,0,1.3,8,12,.6,9);
  for(const s of sides){
    for(let i=0;i<12;i++)k.tree(s*(41+4*Math.sin(i)),i*6-32,8+i%5);
    k.building(s*24,24,10,8,4,white,red);
    for(let i=0;i<6;i++)k.box(wood,s*(2+i*3.5),1.1,16,.34,2.2,.34);
  }
  k.box(wood,0,2.1,16,40,.18,.22);
}

function bidakara(k){
  mass(k,rect(0,0,112,40),0,15,{style:'band',wall:stone});
  mass(k,rect(-18,0,54,34),15,104,{style:'fins',trim:0xd2d3cc,glass:0x506574});
  mass(k,rect(29,0,36,30),15,80,{style:'band',wall:white});
  k.box(steel,-18,106,0,41,4,24);
  k.box(white,0,7,24,30,1,9);
  k.text('BIDAKARA',-18,100,18,24);
  // Hotel and convention centre sit across the drive, north of the towers.
  mass(k,rect(-69,-106,27,54),0,74,{style:'grid',wall:stone,trim:white});
  k.building(0,-110,78,71,13,0xe0d1b2,0x805348);
  k.shape(drum,0xc5b29b,0,15,-110,53,5,53);
}
function djuanda(k){
  mass(k,rect(0,0,64,89),0,7,{wall:white});
  for(const s of sides){
    const x=-14*s,z=22*s;
    mass(k,rect(x,z,33,33),7,74,{style:'curtain',trim:0xaab8bd,glass:0x29678c});
    for(const t of sides)for(const r of sides)k.box(white,x+t*15,41,z+r*15,4,70,4);
    k.box(white,x,75,z,35,2,35);
    k.box(steel,x,78,z,21,5,21);
    k.shape(kite,0xe8bd4a,x,68,z+17,6,6,.7);
  }
  k.shape(drum,stone,0,7.4,0,10,.8,10);
  k.shape(drum,0x54a1ad,0,7.85,0,9,.12,9);
}
function cardig(k){
  mass(k,rect(0,-3,28,19),0,43,{style:'band',wall:white});
  k.shape(drum,glass,0,21,5,25,42,16);
  for(let i=0;i<=10;i++)k.shape(drum,0xc1c9c0,0,1+i*4,5,25.4,.52,16.4);
  for(const s of sides)k.box(0x388763,s*12,22,7,2,44,4);
  k.box(white,0,44,0,27,2,17);
  k.text('CARDIG',0,39,13.3,11,0,'#16673c');
}
function mall(k,id){
  const cip=id==='cipinangIndah',color=cip?0xec732a:0xba3233,w=cip?124:104;
  mass(k,rect(0,0,w,40),0,19,{style:'plain',wall:white});
  for(const s of sides){
    k.box(color,s*(w/2-14),10.5,20,26,21,4);
    for(let i=0;i<3;i++){
      k.box(white,s*(w/2-14),5+i*5.4,22.1,22,.5,.45);
      k.box(glass,s*w/2,4+i*5.5,0,.4,3,37);
    }
    k.box(glass,0,8,20.1*s,w-55,8,.55);
    k.box(color,0,15,s*20,w-42,2,1);
    for(let i=-4;i<=4;i++)k.box(white,i*6,8,s*20.4,.65,9,.8);
  }
  k.box(steel,0,6,25,33,.7,12);
  if(cip){
    k.shape(drum,glass,0,12,21,28,24,19);
    for(let i=0;i<3;i++)k.shape(drum,white,0,8+i*6,21,29,.7,20);
    for(let i=0;i<16;i++){
      const t=i*Math.PI/8;
      k.box(steel,14*Math.sin(t),25,21+10*Math.cos(t),.4,6,.4);
    }
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8,b=a+Math.PI/8;
      k.beam(white,[14*Math.sin(a),28,21+10*Math.cos(a)],[14*Math.sin(b),28,21+10*Math.cos(b)],.38);
    }
  }else{
    k.box(red,0,13,23,37,22,10);
    k.box(glass,0,7,28.1,22,13,.5);
    k.shape(gable,white,0,24,23,40,5,12);
  }
  k.text(cip?'CIPINANG INDAH':'GRAHA CIJANTUNG',0,18,cip?31.3:28.4,22,0,cip?'#be551d':'#982428');
}
function stadium(k){
  for(let i=0;i<12;i++)k.box(i%2?0x509b53:0x579f57,(i-5.5)*9,.24,0,9,.48,70);
  k.box(white,0,.53,0,.2,.08,68);
  k.shape(ring,white,0,.6,0,18.3,2,18.3);
  for(const s of sides){
    k.box(white,0,.54,s*34,105,.09,.2);
    for(const [x,d] of [[52.5,68],[36,40],[47,18]])k.box(white,s*x,.54,0,.2,.09,d);
    for(const t of sides){
      k.box(white,44.25*s,.54,t*20,16.5,.09,.2);
      k.box(white,49.75*s,.54,t*9,5.5,.09,.2);
      k.box(white,52.5*s,1.72,t*3.66,.2,2.44,.2);
      k.beam(white,[52.5*s,2.94,t*3.66],[54.5*s,.55,t*3.66],.09);
      k.box(steel,s*57,11,t*36,.5,22,.5);
      k.box(white,s*57,22,t*36,5,2,.6);
    }
    k.box(white,s*52.5,2.94,0,.22,.2,7.5);
    for(let i=0;i<9;i++)k.box(i%3?0x3678a7:white,0,1+i*.38,s*(37+i),98,.85,1.1);
    for(let i=-5;i<=5;i++)k.box(steel,i*9,6,s*46,.44,12,.44);
    k.box(0xc0c7ca,0,12,s*41,102,.65,13);
    k.box(red,0,11.6,s*34.5,102,.9,.3);
    if(k.detail)for(let i=-5;i<=5;i++)
      k.beam(steel,[i*9,8,s*46],[i*9,11.7,s*35],.16);
  }
  k.text('STADION TUGU',0,10.5,46.5,19);
}

// Local axes follow the main roof or pitch. A wide camera may cover several
// buildings, while the replacement mask stays on the individual structures.
const rows=[];
export const civicOutlines=[];
export function civicSites(site){
  for(const row of rows)site(...row);
}
{
  function add(id,name,x,z,angle,w,d,h,draw,kind='culture',mask=plot(0,0,2*w,2*d),zoom){
    const bogor=id==='cibinongGarden';
    const alias={
      djuanda:['Gedung Djuanda (podium)','Gedung Djuanda I','Gedung Djuanda II'],
      bidakara:['Menara Bidakara','Hotel Bidakara Jakarta'],
      missTjitjih:['Gedung Kesenian Miss Tji Tjih'],
      grahaCijantung:['Mall Graha Cijantung','Mall Cijantung'],
      cipinangIndah:['Cipinang Indah Mall','Mall Cipinang Indah']
    }[id];
    rows.push([bogor?'Bogor':'Jakarta',id,name,kind,x,z,angle,w,d,h,draw,
      {core:!bogor,mask,alias,zoom,pitch:kind==='office'?28:37}]);
    // Jakarta's prebuilt detail meshes are independent of the generic blocks.
    if(!bogor){
      const c=Math.cos(angle),s=Math.sin(angle);
      const inside=(a,b)=>mask((a-x)*c-(b-z)*s,(a-x)*s+(b-z)*c);
      civicOutlines.push({x,z,reach:Math.hypot(w,d),inside,trim:inside});
    }
  }
  add('purnaBhakti','Museum Purna Bhakti Pertiwi · TMII',5770,13203,0,70,72,54,purna,'culture',(u,v)=>Math.hypot(u,v)<65,205);
  add('satriaMandala','Museum Satria Mandala',-1843,5549,Math.PI-.97,35,32,13,satriamandala,'culture',plot(0,0,64,58),113);
  add('museumTekstil','Museum Tekstil',-2826,750,.18,15,26,11,textile,'culture',plot(0,-2,26,44),76);
  add('sumpahPemuda','Museum Sumpah Pemuda',874,293,.56,17,11,11,youth,'culture',plot(0,0,31,16),54);
  add('museumLayang','Museum Layang-Layang Indonesia',-4927,14000,0,14,13,14,kites,'culture',undefined,49);
  add('tamanPrasasti','Museum Taman Prasasti',-1800,-990,.17,25,23,10,inscriptions,'culture',undefined,86);
  add('missTjitjih','Gedung Kesenian Miss Tjitjih',2826,-1023,-.08,24,16,17,theatre,'culture',undefined,74);
  add('cibinongGarden','Kebun Raya Cibinong',2133,34190,-.6,55,43,18,garden,'park',
    (u,v)=>(u/36)**2+((v+8)/22)**2<1||Math.abs(Math.abs(u)-24)<6&&Math.abs(v-24)<5,153);
  const complex=[plot(0,0,116,46),plot(-69,-106,30,55),plot(0,-110,82,74)];
  // The older tile assigns a single height of 126 m to the entire podium.
  add('bidakara','Kompleks Bidakara',690,6698,-.25,86,149,126,bidakara,'office',
    (u,v)=>complex.some(contains=>contains(u,v)),342);
  add('djuanda','Gedung Djuanda I dan II',314,-1064,.43,36,48,81,djuanda,'office',plot(0,0,65,90),166);
  add('cardig','Menara Cardig',4968,7785,1.26,16,15,46,cardig,'office',undefined,91);
  add('cipinangIndah','Mal Cipinang Indah',6553,6360,1.28-Math.PI,65,33,29,mall,'mall',plot(0,0,126,44),186);
  add('grahaCijantung','Mal Graha Cijantung',2965,14537,1.73,55,33,30,mall,'mall',plot(0,0,105,42),163);
  add('stadionTugu','Stadion Tugu',8664,-4881,1.5,61,49,24,stadium,'culture',plot(0,0,116,92),181);
}
