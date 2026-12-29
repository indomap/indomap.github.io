import * as THREE from 'three';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { grow } from '../../../src/models/state-companies/kit.js';
import { pitched, row, spot, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    alunBrebes:[243672.1,76207.8,-.17,104.8,88.8,14,[[-52.4,-22.8,-52.3,-38.4,-48,-44.4,45.9,-33.9,52.4,-26.9,52.3,39.2,47.4,44.4,-42.8,44.2,-49.7,34.9]]],
    brebesMasjid:[243583.3,76208.6,1.4502,54.1,31,20,[[26.2,-4.5,8.4,-3.6,7.9,-15.5,-16.2,-15,-16.2,-5.4,-27.1,-4.7,-26.2,15.5,27.1,12.4]]],
    brebesMenara:[243596,76243,1.4502,6,6,31,[[-3,-3,3,-3,3,3,-3,3]]]
  };
}

export function rows({ group, pi, white, stone, glass, rust, dark, red, wood, drum, octa, onion, tip, lancet, lawn, paving, granite, gilt, turned, part, flat, shade, leaves, stem, bulbShape, mirror, gateHalf, normal }){
  function brebes(k,p){
    const at=(x,z,r)=>spot(p,x,z,r);
    flat(k,p.path,0,.5,paving,0x8d8a80);
    flat(k,grow(p.path,-5.5),.5,.72,lawn);
    shade(k,p,[[243633,76171],[243633,76183],[243630,76196],[243628,76209],[243625,76222],[243624,76235],[243634,76240],[243645,76242],[243656,76246],[243683,76250],[243694,76247],[243705,76250],[243707,76239],[243709,76227],[243711,76214],[243667,76184]]);
    const flagAt=at(243670,76244);
    k.frame(flagAt.x,flagAt.z,flagAt.yaw)(paving,0,.8,0,9,.6,9);k.box(stone,flagAt.x,1.4,flagAt.z,2.4,.8,2.4);
    k.box(0xe4e6e4,flagAt.x,8,flagAt.z,.14,13,.14);
    for(let i=0;i<2;i++)k.box(i?red:white,flagAt.x+1.1,13.4+i*.7,flagAt.z,2.1,.7,.06);
    // Two halves of a red shallot make the gate on the main road.
    for(const [x,z,s] of [[243672.5,76178,-1],[243687.5,76182,1]]){
      const g=turned(k,at(x,z,normal(-.27,.96)));
      for(let i=0;i<3;i++){
        const a=[0xb4476a,0xd8879c,0xc7607f][i];
        g.shape(gateHalf,a,s*(1.9-i*.75),.7,i*.5-.5,s*(4.6-i*1.1),5.8-i*.7,1.1-i*.2);
      }
    }
    // Monument: white shallot, steel panel, medallion between the leaves.
    const c=at(243712,76193),t=turned(k,at(243712,76193,normal(.97,.24)));
    k.shape(drum,paving,c.x,.62,c.z,18,.5,18);k.shape(drum,0x5f8a45,c.x,.9,c.z,15,.5,15);k.shape(drum,0xcfc9bb,c.x,1.05,c.z,11,.6,11);
    t.shape(bulbShape,0xf4f4f0,0,1.2,0,1,1,1);t.shape(stem,0xffffff,0,1.2,0,1,1,1);
    leaves.forEach((g,i)=>{t.shape(g,i%2?0xe2e4e2:0xf4f4f0,0,1.2,0,1,1,1);t.shape(mirror[i],i%2?0xe2e4e2:0xf4f4f0,0,1.2,0,1,1,1);});
    for(const s of [-1,1]){
      const f=t.frame(0,0,s>0?0:pi);
      f(0xdadcda,0,5.3,.95,7.9,4.6,.2);f(0xaab2b6,0,5.3,1.15,7,3.7,.2);
      if(k.detail)for(let i=0;i<7;i++)for(const j of [-1.2,-.5,.6,1.2])f(j>0?0x7d878c:0xc9d0d3,(i-3)*.95,5.3+j,1.27,.55,.34,.1);
      t.shape(new THREE.CylinderGeometry(.5,.5,1,12).rotateX(pi/2),0xe6e4da,0,10,s*.5,2,2,.5);
      f(gilt,0,10,.8,.8,.8,.1);
    }
    masjidBrebes(k,p);
  }

  function masjidBrebes(k,p){
    const m=part(k,p,'brebesMasjid'),{box}=m,x=-9.2,lattice=0xa3472f,pale=0xeceae2;
    box(pale,x,5,-.8,34.6,10,27);box(granite,x,.6,-.8,34.8,1.2,27.2);
    box(0xb9b7ae,x,10.1,-.8,33.4,.3,26);
    pitched(m,x-2,-5,16,6,10.2,2,rust);
    // North wing with offices.
    box(pale,17.8,4,4,18.6,8,16);box(granite,17.8,.5,4,18.8,1,16.2);box(0xb9b7ae,17.8,8.1,4,19,.3,16.4);
    for(const y of [1.4,4.8])row(m,wall(17.8,12,0,18),5,y,1.9,2.1,{color:glass,trim:0xffffff});
    // Wings: three tall ogee bays of red lattice between white piers.
    const crest=(u,w,y,v)=>{box(granite,u,y-.55,v,w,1.1,.5);box(white,u,y-1.2,v+.08,w,.25,.5);
      const n=Math.round(w/(k.detail?1.15:2.6)),e=w/n;
      for(let i=0;i<n;i++){const a=u-w/2+e*(i+.5);box(gilt,a,y+.22,v,e*.78,.45,.4);if(k.detail)box(gilt,a,y+.62,v,e*.36,.4,.4);}};
    for(const s of [-1,1]){
      const c=x+s*12.1;
      crest(c,10.4,10.4,13);
      for(let i=-1;i<=1;i++){
        const u=c+i*3.2;
        m.shape(lancet,white,u,.9,12.9,2.95,8,.5);m.shape(lancet,lattice,u,1,13.05,2.4,7.4,.5);
        m.shape(lancet,white,u,.9,13.2,2.2,3.2,.5);m.shape(lancet,wood,u,.9,13.32,1.6,2.6,.5);
        box(dark,u,1.9,13.6,.7,2,.1);
        if(k.detail)for(let j=0;j<4;j++)for(const e of [-1,1])m.beam(0xd9907a,[u-e*1.05,4+j*.95,13.36],[u+e*1.05,5.2+j*.95,13.36],.05);
      }
      for(let i=0;i<4;i++){box(white,c+(i-1.5)*3.2,4.7,13.2,.42,9.4,.8);box(granite,c+(i-1.5)*3.2,.8,13.25,.55,1.6,.9);}
      // Dome on a grey drum with a golden ring.
      const d=x+s*11.5;
      m.shape(drum,granite,d,11.4,4,8,2.6,8);m.shape(drum,gilt,d,12.8,4,7.7,.25,7.7);
      if(k.detail)for(let i=0;i<14;i++){const a=i*pi/7;m.frame(d+4*Math.sin(a),4+4*Math.cos(a),a)(0xe4c777,0,11.7,0,.6,.9,.12);}
      m.shape(onion,0xf7f7f4,d,12.85,4,8.6,6.6,8.6);m.shape(tip,0xf7f7f4,d,19.2,4,1.5,3,1.5);
    }
    // Granite gate, stepping up in the middle.
    box(granite,x,5.4,12.6,14,10.8,2.4);crest(x-5.2,3.6,11.4,13.9);crest(x+5.2,3.6,11.4,13.9);
    box(0x666f72,x,6.3,13.1,7.2,12.6,2.4);crest(x,7.4,13.3,14.4);
    sign(m,wall(x,14.36,0,7),'MASJID AGUNG BREBES',10.6,.72,'#ffffff',.06);
    m.shape(lancet,0xe9e7dd,x,.6,14.2,5.2,8.6,.5);m.shape(lancet,granite,x,.6,14.32,4.5,7.9,.5);
    box(0x1f7a4c,x,5.7,14.62,4.3,1.3,.12);
    if(k.detail){for(let i=0;i<9;i++)box(gilt,x-1.8+i*.45,5.7+(i%3-1)*.2,14.7,.3,.55,.06);
      for(let i=-2;i<=2;i++)m.beam(gilt,[x,6.4,14.64],[x+i*.62,8.1-Math.abs(i)*.35,14.64],.09);}
    box(0x26423a,x,2.6,14.6,3.6,4,.14);
    for(const s of [-1,1]){m.shape(lancet,white,x+s*5.2,2.6,13.7,1.6,3.6,.4);m.shape(lancet,lattice,x+s*5.2,2.8,13.8,1.1,3,.4);}
    // Minaret at the southern corner of the street.
    const t=part(k,p,'brebesMenara');
    t.box(granite,0,1.5,0,5,3,5);t.box(0xe6e9e2,0,11,0,3.5,17,3.5);
    for(const s of [-1,1])for(const e of [-1,1])t.box(granite,s*1.7,11,e*1.7,.6,17,.6);
    for(let i=0;i<4;i++){
      const f=t.frame(0,0,i*pi/2);
      for(const y of [6,10,14])f(dark,0,y,1.76,.7,1.5,.1);
      f(white,0,20.7,2.4,5,1.3,.3);for(const u of [-1.5,-.5,.5,1.5])f(dark,u,20.8,2.52,.45,.55,.1);
    }
    t.box(granite,0,19.7,0,4.6,.7,4.6);
    t.shape(octa,0xe6e9e2,0,23.4,0,3,6,3);t.shape(octa,granite,0,26.5,0,3.7,.5,3.7);
    t.shape(onion,0xf7f7f4,0,26.7,0,3.2,3,3.2);t.shape(tip,0xf7f7f4,0,29.6,0,.7,1.8,.7);
  }

  return [
    {group,id:'alunBrebes',name:'Alun-Alun Brebes',alias:['Masjid Agung Brebes','Tugu Bawang Merah dan Telur Asin'],kind:'landmark',h:32,parts:['brebesMasjid','brebesMenara'],pad:6,draw:brebes,view:{zoom:132,bearing:98,pitch:24}}
  ];
}
