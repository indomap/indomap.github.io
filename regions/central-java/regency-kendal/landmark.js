import { sign } from '../../../src/models/bsd-landmarks.js';
import { grow, vec, walls } from '../../../src/models/state-companies/kit.js';
import { facet, hipped, round, row, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    alunKendal:[372713,81721,1.1495,63,45,54,[[-31.5,21,-25.5,21,-25.5,34,-11.5,34,-11.5,21,31.5,21,31.5,-22,-31.5,-22]]]
  };
}

export function rows({ group, pi, white, dark, steel, red, spike, leaf, half, disc, bulb, turned, around, plain, site, tube, lawn, tree, person }){
  // Great mosque of Kendal as rebuilt since 2022: white walls folded like cloth, a
  // ribbed golden dome and the older green and cream minaret; the square lies
  // across the coast road.
  function kendal(k,p){
    const {box}=k,d=k.detail,cream=0xeae6d6,mint=0x86bd9c,gold=0xc98f3a,slate=0x4b4c55,n=d?5:2;
    const ring=vec([[-31.5,21],[31.5,21],[31.5,-22],[-31.5,-22]]);
    walls(ring,(a,b,l,x,z,yaw)=>{
      const t=turned(k,x,z,yaw),c=Math.round(l/(d?6.2:10)),g=l/c;
      for(let i=0;i<c;i++){
        const u0=-l/2+i*g,q=s=>[u0+s*g,16.8+1.9*Math.abs(2*s-1)**1.6,-1.2*Math.sin(s*pi)];
        for(let j=0;j<n;j++){
          const [e,h,o]=q(j/n),[f,m,w]=q((j+1)/n);
          for(const s of d?[1,-1]:[1])facet(t,white,[[e,0,o],[f,0,w],[f,m,w],[e,h,o]],[0,0,s]);
        }
        if(d)t.shape(round,0xffffff,u0+g/2,0,-1.3,g*.8,11,.55);t.shape(round,0x2c2f34,u0+g/2,0,-.72,g*.62,10,.12);
        if(d)for(const s of [-1,0,1])t.box(0xb9b6ab,u0+g/2+s*g*.16,4.4,-.56,.14,8.8,.08);
      }
    });
    box(0xdedbd0,0,14.6,-.5,60,.8,40);
    hipped(k,0,-.5,52,33,15,6.5,slate,{over:1,cut:.36,eave:white});
    box(white,0,21.6,-.5,24,1.6,24);
    tube(k,white,0,-.5,22,27.4,9.7,9.7,32);tube(k,cream,0,-.5,27.2,27.9,10.3,10.3,32);
    around(turned(k,0,-.5),d?20:8,q=>row(q,wall(0,9.65,0,3),1,23.2,1.5,3,d?{color:dark,trim:0xffffff,geo:round}:{color:dark}));
    const on=(a,e,o=0)=>[(9.8+o)*Math.cos(e)*Math.sin(a),27.8+(12+o)*Math.sin(e),(9.8+o)*Math.cos(e)*Math.cos(a)-.5];
    k.shape(half,gold,0,27.8,-.5,19.6,24,19.6);
    // White petals climb from the drum, then white ribs run to the finial.
    for(let i=0;i<16;i++){
      const a=i*pi/8,m=d?6:2,w=t=>.187*(1-t**2.6),e=t=>t*.98;
      for(let j=0;j<m;j++){const s=j/m,t=(j+1)/m;facet(k,0xf6f2e6,[on(a-w(s),e(s),.12),on(a+w(s),e(s),.12),on(a+w(t),e(t),.12),on(a-w(t),e(t),.12)],on(a,.5).map((v,q)=>q===1?.5:v));}
      if(d)k.beam(0xf6f2e6,on(a+pi/16,.9,.1),on(a+pi/16,1.42,.1),.13);
    }
    k.shape(bulb,gold,0,39.4,-.5,1.5,3,1.5);box(gold,0,43.2,-.5,.2,2.2,.2);
    // The tall gable with its curved shoulders over the doors.
    const g=u=>28.5-10.8*(Math.abs(u)/17)**.62,at0=3;
    for(let i=0;i<(d?16:6);i++){
      const c=d?16:6,a=-17+i*34/c,b=a+34/c;
      for(const [z,s] of [[22.2,1],[21,-1]])facet(k,white,[[at0+a,0,z],[at0+b,0,z],[at0+b,g(b),z],[at0+a,g(a),z]],[0,0,s]);
      facet(k,white,[[at0+a,g(a),22.2],[at0+b,g(b),22.2],[at0+b,g(b),21],[at0+a,g(a),21]]);
    }
    for(const s of [-1,1])box(white,at0+s*16.95,8.8,21.6,.1,17.6,1.2);
    k.shape(disc,dark,at0,21.6,22.3,3.4,3.4,.3);k.shape(disc,0xf6f2e6,at0,21.6,22.45,2.6,2.6,.3);k.shape(disc,gold,at0,21.6,22.6,1.2,1.2,.3);
    sign(k,wall(at0,22.3,0,20),'MASJID AGUNG KENDAL',15.2,1.35,'#b0863a',.06);
    for(const u of [-9,-3,3,9]){if(d)k.shape(round,0xffffff,at0+u,0,21.9,5.2,11.6,.55);k.shape(round,0x2c2f34,at0+u,0,22.1,4.2,10.6,.5);}
    // Minaret.
    const t=turned(k,-18.6,27.4),o=(c,a,b,r,s=r,m=d?24:8)=>tube(t,c,0,0,a,b,r,s,m);
    o(0x9fb8b0,0,5.6,5);around(t,d?16:8,q=>q.box(0xf4f1e8,0,2.8,4.95,.5,5.6,.4));
    for(let i=0;i<3;i++){o(cream,5.6+i*1.6,6.9+i*1.6,6.3-i*.15);o(mint,6.9+i*1.6,7.2+i*1.6,6.45-i*.15);}
    o(cream,10.4,12,5.9);o(mint,12,16.6,6.4,3.9,8);
    o(cream,16.6,30,3.7,3.4,8);around(t,8,q=>{row(q,wall(0,3.42,0,2.6),1,19.4,1.1,6.4,{color:0x59605a,trim:0xffffff,geo:round});q.box(mint,0,18.2,3.5,2.4,.5,.3);});
    o(cream,29.4,30.4,3.6,4.7);o(cream,30.4,31.6,4.7);o(mint,31.6,32,4.9);
    o(mint,32,33,3.1,2.8);o(cream,33,43,2.8,2.7);
    if(d)for(let y=0;y<7;y++)around(t,8,q=>{for(const s of [-1,1])q.beam(0xc5c8b8,[s*1.06,34+y*1.25,2.56],[0,34.6+y*1.25,2.86],.07);});
    o(cream,43,44,2.8,4.1);o(cream,44,45.2,4.1);o(mint,45.2,45.5,4.3);
    o(cream,45.5,47.8,2.6);around(t,8,q=>row(q,wall(0,2.55,0,2),1,45.8,.9,1.7,{color:dark,geo:round}));o(mint,47.8,48.2,3.4);
    t.shape(d?half:leaf,mint,0,48.2,0,6.2,6.2,6.2);box(gold,-18.6,52.6,27.4,.18,2.8,.18);
    // The square: grass, a kerbed path across it, a ring of trees and white stalls.
    const f=p.parts.kendalField,c=p.parts.kendalGarden,[a0,a1,a2,a3]=f;
    plain(k,f,-.4,.25,0xcbb9a0);plain(k,grow(f,-3.2),-.4,.42,lawn);
    k.beam(0xcdb79a,[(a0.x+a1.x)/2,.36,(a0.y+a1.y)/2],[(a2.x+a3.x)/2,.36,(a2.y+a3.y)/2],.3);
    walls(f,(a,b,l,x,z,yaw)=>{const e=turned(k,x,z,yaw),m=Math.round(l/(d?8:24));for(let i=0;i<m;i++)tree(e,(i+.5)*l/m-l/2,-2.6,5.5+i%3);
      if(l<60||x<-90)for(let i=0;i<4;i++){const u=(i-1.5)*l/5;for(const s of [-1,1])for(const v of [-6.6,-9])e.box(steel,u+s*1.2,1.4,v,.12,2.2,.12);e.shape(spike,0xf7f5ee,u,3.3,-7.8,4.6,1.8,4.6);}});
    plain(k,c,-.4,.3,0x6f9a4a);
    for(const [x,z,h] of [[-79,92,15],[-66,86,13],[-58,95,14],[-80,106,14],[-68,101,16],[-60,110,13],[-76,118,13],[-64,118,12]])tree(k,x,z,h);
    // Garuda garden: three figures under the state emblem and white letters.
    if(!d)return;
    const e=turned(k,-56.2,84,.75);
    e.box(0x4a4d50,0,.8,0,16,1.2,1.6);sign(e,wall(-3.2,.85,0,8),'TAMAN',1.5,1.9,'#ffffff',.1);sign(e,wall(4.4,.85,0,8),'GARUDA',1.5,1.5,'#ffffff',.1);
    e.box(0x2f3336,0,1.6,-3.4,5,2.6,3);e.box(red,0,3,-3.4,5.4,.3,3.4);
    [[-1.4,0x8a5638],[0,0x3f4247],[1.4,0x2f8f8d]].forEach(([u,q])=>{person(e,q,u,3.1,-3.4,2.3);e.beam(q,[u,4.7,-3.3],[u*.5,5.9,-3.3],.12);});
    e.shape(leaf,gold,0,7.1,-3.4,1.4,2,.8);e.box(red,0,7,-2.95,.7,.8,.2);for(const s of [-1,1])for(let i=0;i<4;i++)e.beam(gold,[s*.4,7.4,-3.4],[s*(2.5-i*.3),8.1-i*.55,-3.4],.17);
  }

  return [
    {group,id:'alunKendal',name:'Alun-Alun dan Masjid Agung Kendal',alias:['Masjid Agung Kendal','Alun-Alun Kendal'],kind:'culture',h:54.5,parts:['kendalField','kendalGarden'],pad:3,draw:site(kendal),view:{zoom:104,bearing:52,pitch:18}}
  ];
}
