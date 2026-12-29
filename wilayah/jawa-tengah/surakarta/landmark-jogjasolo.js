import { at, sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, round, row, spot, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    soloBalapan:[441156.6,152093.7,.1989,57,33,15,[[28.4,-7.4,28.5,-12.5,26.3,-13.8,26.3,-16.5,-28.5,-16.5,-28.4,-8.5,-18.6,-8.7,-18.5,.9,-10.3,.9,-10.3,7.8,8.9,7.9,8.9,16.5,17.5,16.5,17.5,8.7,24.8,8.7,24.7,-3.5]]],
    balapanPeron:[441133.7,152064.1,.2129,255.2,39.8,15,[[-127.6,-5.9,-127.6,19.3,-12.2,19.9,42.9,16.9,127.6,19.9,127.6,-10.8,122.2,-19.9,7.7,-19.9,7.3,-12.5,-33.9,-12.7,-33.9,-5.5]]],
    kratonSolo:[441901.2,154345.1,2.798,86.6,24.8,9,[[-43.2,-5.7,-43.3,5.6,-5.6,5.6,-5.6,12.4,12.9,12.4,12.9,6.2,43.2,6.2,43.3,-5.2,12.7,-5.2,12.7,-12.4,-5.2,-12.4,-5.3,-5.8]]],
    sanggaBuwana:[441907.7,154384.1,2.7203,14.8,14.8,30,[[7.4,-3.2,3,-7.1,-2.5,-7.4,-7.4,-3.2,-7.1,3.1,-3.3,7.3,2.8,7.4,7.4,3.1]]],
    sewakaSolo:[441835.5,154435,1.2331,91.4,104.6,10,[[-41.9,43,-1.1,41.6,-.4,45,5.6,44.7,6.2,52.3,27.6,51,27.1,43.1,36.5,42.2,35.6,.8,45.7,.3,45.7,-52.3,4.5,-49,4.4,-52.3,-24.5,-50.7,-24,-47.7,-28.2,-47.1,-27.9,-7.5,-45.7,-6.4,-44.4,8.4,-8,6,-7.9,9.1,-3.4,8.2,-2.9,12.5,-43.4,14.8]]],
    mangkunegaran:[441350.3,153113.2,-.2717,63.4,51.9,15,[[31.7,-25.4,19,-26,-31.7,-25.1,-31.3,25.2,31.7,26]]],
    mangkuPringgitan:[441361.7,153081.3,-.2717,27.3,16.3,9,[[-13.5,7.9,13.7,8.2,12.2,-8.2,-13.7,-8.2]]],
    mangkuKiri:[441331.3,153064,-.2717,28.5,16.4,9,[[14.3,8.2,11.3,-7.8,-13.8,-8.2,-14.3,-3,-11.4,.6,-11.2,8.2]]],
    mangkuKanan:[441393.2,153082.3,-.2717,27.3,17.4,9,[[-10.7,-7.5,-13.6,-.8,-13.6,8.6,10.1,8.7,9.4,-.2,13.6,-3.4,13.5,-8.7]]],
    mangkuDalem:[441365.8,153058.1,-.2717,45,32.4,13,[[-22.2,-16.2,-22.5,-.3,-18.1,16.2,19.6,14.6,22.4,7.9,22.5,-16.1]]],
    mangkuTaman:[441338,153157.4,-.2717,68,24,2,[[-34,-12,34,-12,34,12,-34,12]]],
    zayedSolo:[441783.6,151844.5,1.1439,77.1,122.1,30,[[-2.3,-60,-4.2,-60,-4.2,-58.5,-11,-58.5,-11,-52.6,-34.7,-52.6,-34.6,-41.6,-38.5,-41.6,-38.4,-22.5,-35.1,-22.5,-34.7,44.9,-36.3,44.9,-36.2,60.5,-21,60.5,-21.1,59.1,-9.4,59.2,-9.4,61,9.8,61.1,9.8,59.3,21.5,59.4,21.5,60.7,36.5,60.8,36.5,45.5,34.9,45.4,34.9,-22.1,38.5,-22.1,38.5,-41.2,34.6,-41.2,34.6,-52.3,10.9,-52.4,10.9,-58.3]]]
  };
}

export function rows({ plans, group, pi, tau, white, gold, dark, glass, blue, drum, octagon, ratna, bell, onion, rock, cube, on, range, both, joglo, hall, gableFront, canopy, kai }){
  // Solo Balapan: a tiered louvred roof over the hall of 1927, a tiled porch.
  function balapan(k,p){
    const {box}=k,louvre=0x3b464b,pale=0xdedfda;
    box(0xe9e6dc,-13,2.4,-8.5,30,4.8,14);hipped(k,-13,-8.6,30,15,4.8,2.4,0xa0523b,{over:.6});row(k,wall(-13,-1.5,0,28),7,.5,2.6,3.2,{color:glass,trim:white});
    box(0xe9e6dc,12.6,2.9,-3.6,26,5.8,23);row(k,wall(12.6,7.9,0,26),7,.4,2.8,3.9,{color:0x4a4038,trim:0xc9beab});
    box(pale,8,5.6,2.4,36,.9,12.4);box(0x8d8f8c,8,6.1,2.4,36.4,.16,12.8);
    // Three open tiers of slats, then a hip with a tall finial.
    range(3,i=>{const w=25-i*2.2;box(0xcfcabd,12.6,6.5+i*1.35,-3.6,w-2,1.3,w-4);hipped(k,12.6,-3.6,w,w-2,6.8+i*1.35,.75,louvre,{over:.6,cut:.12,eave:0xa7adab});});
    hipped(k,12.6,-3.6,19.6,17.6,10.9,4,0x6d7466,{over:.8});hipped(k,12.6,-3.6,2.6,2,14.6,1.1,0x6d7466,{over:.4});box(gold,12.6,17,-3.6,.12,3,.12);
    // Drop-off porch shaped as a small pendopo.
    both(s=>range(2,i=>{box(0x9ba39f,13.2+s*3.9,1.1,10.4+i*5.2,.9,2.2,.9);box(white,13.2+s*3.9,2.9,10.4+i*5.2,.7,1.8,.7);}));
    box(white,13.2,4.1,12.7,9.6,.8,8.4);hipped(k,13.2,12.7,8.4,7.2,4.6,2.6,0xb4553d,{over:.7});k.shape(ratna,0xb4553d,13.2,7,12.7,.7,.9,.7);
    kai(k,14.2,17,5.45,'Solobalapan',1.1,'#eef1f4',3.1);
    sign(k,wall(-2,8.1,0,20),'STASIUN SOLO BALAPAN',5.6,.55,'#24457c',.6);
    const a=on(k,p,'balapanPeron'),zinc=0xe4e6e3;
    canopy(a,17,-125,125,4.4,6,zinc,1.6);canopy(a,12.3,-125,125,3.2,5.9,0xc7ccca,1.6);canopy(a,6.1,-124,120,8,6.6,zinc,1.8);canopy(a,.1,-124,120,3.2,5.8,0xc7ccca,1.8);
    canopy(a,-6.6,-30,120,4.6,6,zinc,.3);
    a.box(0xe9e6dc,64,2.5,-14.4,108,5,8);pitched(a,64,-14.4,112,10.4,5,2,0x9a5640);row(a,wall(64,-10.4,0,104),k.detail?20:9,.4,2,3.2,{color:glass,trim:white});
  }

  // Keraton Surakarta: blue Kori Kamandungan, the tower Panggung Sangga Buwana
  // and the halls around the Sasana Sewaka.
  function kratonSolo(k,p){
    const {box}=k,pale=0x7cc3dc,grey=0x6f6d6a;
    both(s=>{const x=s>0?27.8:-25.2,w=s>0?30:37;box(white,x,2.1,0,w,4.2,9);pitched(k,x,0,w+1,12,4.2,3.4,grey);row(k,wall(x,4.5,0,w),k.detail?9:5,.4,1.7,2.9,{color:blue,trim:white});});
    box(white,3.6,2.8,-5,17,5.6,13);hipped(k,3.6,-3,18,17,5.4,4,grey,{over:.6});
    // Open porch: scalloped arches under a carved crest with two dragons.
    const zf=12.2;
    box(pale,3.6,5.4,8.4,19,.7,8);box(blue,3.6,5.9,zf,19.6,.5,.7);pitched(k,3.6,8,18.6,8.6,5.8,1.2,grey);
    range(4,i=>{const x=-5.4+i*6;box(blue,x,2.6,zf-.2,.4,5.2,.4);box(white,x,.3,zf-.2,.9,.6,.9);if(i<3&&k.detail)both(s=>{k.beam(blue,[x+3-s*2.8,3.7,zf-.2],[x+3-s*1.5,4.9,zf-.2],.16);k.beam(pale,[x+3-s*1.6,4.9,zf-.2],[x+3,4.6,zf-.2],.14);});});
    row(k,wall(3.6,1.6,0,17),4,.3,2.6,3.9,{color:0xd9d59a,trim:blue});
    const crest=u=>u>7.6?1.5:u>3.6?.55+.5*Math.cos((u-3.6)*1.2):1.2+1.5*(1-u/3.6);
    range(16,i=>{const a=-9.6+i*1.2,b=a+1.2,y=6.1;for(const s of [1,-1])facet(k,i%2?pale:blue,[[3.6+a,y,zf+s*.2],[3.6+b,y,zf+s*.2],[3.6+b,y+crest(Math.abs(b)),zf+s*.2],[3.6+a,y+crest(Math.abs(a)),zf+s*.2]],[0,0,s]);
      if(k.detail){k.shape(ratna,i%3?blue:white,3.6+a+.6,y+crest(Math.abs(a+.6))-.1,zf,.6,.7,.4);k.shape(rock,white,3.6+a+.6,y+.45,zf+.22,.5,.4,.2);}});
    box(dark,3.6,7.2,zf+.3,.9,1,.2);both(s=>k.shape(rock,white,3.6+s*8.4,1.4,zf+.7,1,1.8,1));
    // Octagonal tower of four storeys.
    const t=on(k,p,'sanggaBuwana');
    for(const [y,h,w] of [[0,7.5,12.6],[7.5,6.5,12.2],[14.6,5.6,9.4]])t.shape(octagon,white,0,y+h/2,0,w,h,w);
    for(const [y,w] of [[7.3,13],[13.9,13.2]])t.shape(octagon,0xd9d5ca,0,y,0,w,.5,w);
    if(k.detail)range(8,i=>{const a=i*pi/4+pi/8,[u,v]=[Math.sin(a)*5.85,Math.cos(a)*5.85];range(12,j=>t.frame(u,v,a)(0xdedacf,0,.8+j*1.1,.1,1.1,.55,.7));});
    range(8,i=>{const a=i*pi/4,f=r=>wall(Math.sin(a)*r,Math.cos(a)*r,a,4);for(const [y,r] of [[2,5.75],[9,5.6]])if(i%2===0)row(t,f(r),1,y,1.4,2.8,{color:0x5d8aa6,trim:white,geo:round});row(t,f(4.3),1,15.4,1.4,3,{color:0x5d8aa6,trim:white});
      const g=t.frame(Math.sin(a)*6.4,Math.cos(a)*6.4,a);g(blue,0,15.3,0,5.3,.12,.12);g(blue,0,14.7,0,5.3,.1,.1);if(k.detail)range(6,j=>g(blue,(j-2.5)*.9,14.75,0,.08,1.1,.08));
      const b=a+pi/8;t.beam(blue,[Math.sin(b)*6.9,14.2,Math.cos(b)*6.9],[Math.sin(b)*6.9,20.2,Math.cos(b)*6.9],.13);});
    t.shape(octagon,0xc9d6da,0,14.25,0,14,.3,14);
    const roofRing=(y0,y1,a,b,c)=>range(8,i=>{const e=(i*2-1)*pi/8,f=e+pi/4,q=(r,g,y)=>[Math.sin(g)*r,y,Math.cos(g)*r];facet(t,c,[q(a,e,y0),q(a,f,y0),q(b,f,y1),q(b,e,y1)],[Math.sin(e+pi/8),1,Math.cos(e+pi/8)]);});
    t.shape(octagon,pale,0,20.2,0,14.6,.3,14.6);roofRing(20.3,21.6,7.6,4.6,grey);
    t.shape(octagon,white,0,22.1,0,7.6,1.6,7.6);range(8,i=>row(t,wall(Math.sin(i*pi/4)*3.5,Math.cos(i*pi/4)*3.5,i*pi/4,2),1,21.8,1,.9,{color:0x5d8aa6}));
    roofRing(22.8,27.2,4.7,.35,0x4c4a4b);k.detail&&range(8,i=>{const b=i*pi/4+pi/8;t.beam(0x8f999c,[Math.sin(b)*4.6,23,Math.cos(b)*4.6],[Math.sin(b)*.4,27.2,Math.cos(b)*.4],.1);});
    t.shape(ratna,gold,0,27.1,0,1,1.3,1);t.box(dark,0,28.9,0,.12,1.6,.12);t.shape(rock,gold,.15,29.8,0,1.5,.7,.3);
    // Inner palace, roof by roof from the satellite image.
    const s=on(k,p,'sewakaSolo'),origin={x:plans.sewakaSolo[0],z:plans.sewakaSolo[1],angle:plans.sewakaSolo[2]};
    const place=(x,z)=>{const q=spot(origin,x,z,0);return [q.x,q.z];};
    joglo(s,...place(441873,154428),36,31,5,6.2,0x5f6468,{skirt:.42,low:1.6,post:blue,rim:pale});
    for(const [x,z,w,d,y,r,c] of [[441849,154421,31,13,5,3,0xb5674f],[441814,154413,27,33,6,7,0x7a7469],[441827.6,154431,28,20,5,4.4,0x6f6b64],[441835,154391,13,19,4.6,2.6,0x8b8578],[441809,154388,15,19,4.6,3.2,0x7a7469],[441827.6,154465,33,10,4.4,2.6,0xb5674f],[441806,154433,18,17,4.8,4,0x6f6b64]])hall(s,...place(x,z),w,d,y,r,white,c);
    joglo(s,...place(441855.6,154464),38,22,4.8,4.4,0x8fa3a4,{skirt:.45,low:1.4,post:blue,rim:pale});
  }

  // Pura Mangkunegaran: the largest pendopo of Java behind its gilded porch.
  function mangku(k,p){
    const {box}=k,shingle=0x6d6963,metal=0xd9dcd8,teal=0x3f6f63;
    box(0x8f887b,0,.5,0,60,1,49);
    // Zinc verandah, broad hip, steep crown.
    hipped(k,0,0,62,50.5,4.6,.7,metal,{over:.4,cut:.18,eave:teal});
    hipped(k,0,-1,53,42,5.6,3.6,shingle,{over:.3,cut:.52,eave:teal});hipped(k,0,-1,30.2,18.8,9.4,4.3,shingle,{over:.3,cut:.78,eave:shingle});
    box(shingle,0,13.9,-1,15.6,.6,2.8);hipped(k,0,-1,14.6,3.4,14,1,shingle,{over:.3});k.beam(dark,[0,15,-1],[0,17,-1],.06);
    for(const [w,d,s] of [[60,48.4,k.detail?5:15],[42,31,k.detail?6:16],[14,10,7]]){
      const n=Math.round(w/s),m=Math.round(d/s),c=w<20?0x8a5a35:teal,h=w<20?9:w<50?6.4:4.6;
      range(n+1,i=>both(e=>{const x=(i/n-.5)*w;k.box(c,x,h/2,e*d/2-(w<50?1:0),.3,h,.3);if(k.detail&&w>50)k.box(gold,x,1.4,e*d/2,.55,.7,.55);}));
      range(m-1,i=>both(e=>k.box(c,e*w/2,h/2,((i+1)/m-.5)*d-(w<50?1:0),.3,h,.3)));
    }
    // Gilded gable of the porch.
    box(0xb98f35,0,4.7,27.5,14.4,.8,5.4);gableFront(k,0,30,14.6,5.1,2.5,gold,.4);pitched(k,0,27.4,5.6,14.6,5.1,2.4,shingle,pi/2);both(s=>{for(const v of [25.4,29.6])k.box(gold,s*6.5,2.3,v,.4,4.6,.4);k.beam(0xf0cf6c,[s*7.3,5.2,30.3],[0,7.7,30.3],.18);k.shape(ratna,0xf0cf6c,s*2,5.6,30.3,1.5,1.1,.5);});k.shape(ratna,0xf0cf6c,0,5.6,30.3,1.8,2.2,.5);
    const j=(id,x,z,w,d,y,r,c=shingle,o={})=>joglo(on(k,p,id),x,z,w,d,y,r,c,{skirt:.3,low:1.2,walls:0xeceade,...o});
    j('mangkuPringgitan',0,0,25,14.6,5.4,4.4,0x7a766d,{walls:0,post:teal});j('mangkuKiri',1,1,21,14,5,3);j('mangkuKanan',-1.4,.6,21,14,5,3);j('mangkuDalem',0,-1,41,28,6,8.4,0x8b857a,{skirt:.24});
    // Round lawns and the lobed fountain.
    const t=on(k,p,'mangkuTaman');
    t.box(0xd9d5ca,0,.1,0,66,.2,23);both(s=>{t.box(0x6fa03f,s*20.5,.25,0,22,.2,20);t.shape(drum,0x6fa03f,s*31,.25,0,4,.2,20);});
    range(8,i=>{const a=i*pi/4;t.shape(drum,white,Math.sin(a)*3.6,.6,Math.cos(a)*3.6,5,.9,5);});t.m.shape(drum,0x3b7a6a,0,1.1,0,10,.2,10,0,true);t.shape(bell,gold,0,1.1,0,1.2,3,1.2);
  }

  // Masjid Raya Sheikh Zayed, a small sister of the Grand Mosque in Abu Dhabi.
  function zayed(k){
    const {box}=k,pure=0xf8f7f3,marble=0xd9d8d2,pool=0x1f3f73,d=k.detail,D=d?drum:octagon;
    const dome=(x,z,r,y,o={})=>{
      const h=o.drum??r*.9,c=o.color??marble,n=r>4?12:4;
      if(!d&&r<2.2)return;
      k.shape(D,pure,x,y+h/2,z,r*1.88,h,r*1.88);if(d)k.shape(D,pure,x,y+h,z,r*2.1,r*.12,r*2.1);
      if(d)range(n,i=>{const a=i/n*tau,f=wall(x+Math.sin(a)*r*.93,z+Math.cos(a)*r*.93,a,1);row(k,f,1,y+h*.15,r*2.7/n,h*.68,{color:r>4?0x8a7f5a:0xb9b9b4,out:0,depth:.2});});
      k.shape(onion[d?r<2.6?1:2:0],c,x,y+h,z,r*2,r*1.95,r*2);
      if(d||r>6)k.shape(ratna,gold,x,y+h+r*1.88,z,r*.2+.1,r*.36+.3,r*.2+.1);
    };
    const crown=(x,z,w,l,y)=>{box(pure,x,y+.35,z,w,.7,l);if(d&&w<40)for(const [u,v,q,t] of [[x,z+l/2,w,0],[x,z-l/2,w,1],[x+w/2,z,l,2],[x-w/2,z,l,3]]){const n=Math.round(q/3.4),g=k.frame(u,v,t>1?pi/2:0);range(n,i=>g(pure,(i+.5)*q/n-q/2,y+1,0,1.1,.9,.3));}};
    const doors=(x,z,yaw,w,n,y,a,h)=>row(k,wall(x,z,yaw,w),n,y,a,h,{color:0x6f5a2c,trim:0xece9df,geo:round});
    const jewels=(x,z,yaw,n,m,y,s=1)=>{if(d){const g=k.frame(x,z,yaw);range(n,i=>range(m,j=>(i+j)%2||g(0xb98a4a,(i-(n-1)/2)*s,y+j*s,.05,.42*s,.42*s,.16)));}};
    // Reflecting pools at the foot of both arcades.
    both(s=>{k.m.shape(cube,pool,s*34.4,.15,11,3,.3,66,0,true);box(0xe9e5da,s*30.4,.2,11.5,5,.4,68);});
    box(0xeae6dc,0,.2,24,50,.4,44);
    // Prayer hall with the main dome and two side domes on square blocks.
    box(pure,0,7,-24,46,14,54);crown(0,-24,46,54,14);box(pure,0,6,-55,21,12,7);
    both(s=>{row(k,wall(s*23,-24,s*pi/2,50),k.detail?8:3,8.6,1.8,3.2,{color:0xc0a253,trim:pure,geo:round});});
    box(pure,0,16.5,-28.8,22,5,22);range(d?4:0,i=>{const [x,z]=at({x:0,z:-28.8,yaw:i*pi/2+pi/4},0,12.6);dome(x,z,1.7,17.5,{drum:2.2});});
    range(8,i=>{const [x,z]=at({x:0,z:-28.8,yaw:i*pi/4+pi/8},0,9.4);d&&dome(x,z,1.05,19,{drum:1.6});});
    dome(0,-28.8,8.4,19,{drum:5.6});
    both(s=>{
      const x=s*29.4,z=-29.5;box(pure,x,7.2,z,17.5,14.4,18);crown(x,z,17.5,18,14.4);box(pure,x,16.5,z,13,4.2,13);k.shape(octagon,pure,x,19.4,z,12.6,2.6,12.6);
      range(4,i=>{const [a,b]=at({x,z,yaw:i*pi/2+pi/4},0,8);dome(a,b,1.15,16.4,{drum:1.6});});
      dome(x,z,5,20.6,{drum:3});dome(s*30.6,-46.8,2.4,8.5,{drum:2});box(pure,s*29.6,4.2,-46.8,9,8.6,9);
      if(d)doors(x+s*8.75,z,s*pi/2,12,3,.8,2,4.6);jewels(x+s*8.8,z,s*pi/2,11,3,7.6);
      // Arcade: twin columns with gilded capitals under round arches.
      box(pure,s*29.4,3.6,13,9.4,7.2,67);box(pure,s*31,8,13,8,1.6,67);crown(s*29.4,13,9.8,67,8.4);
      range(6,i=>dome(s*30,-15.5+i*11.8,2.25,8.8,{drum:2,color:pure}));
      row(k,wall(s*34.15,13,s*pi/2,66),k.detail?20:6,.7,2.2,4.9,{color:0x8e8c86,geo:round});if(d)row(k,wall(s*24.7,24,-s*pi/2,40),k.detail?12:6,.6,2,4.9,{color:0x8e8c86,geo:round});
      if(d)range(23,i=>{const g=k.frame(s*34.6,-20+i*3,0);g(pure,0,2.4,0,.55,4,.55);g(gold,0,4.4,0,.72,.7,.72);});
      // Corner halls on the entrance side.
      box(pure,s*29,7,53.2,15,14,15);crown(s*29,53.2,15,15,14);
      for(const [a,b,yaw] of [[s*29,60.7,0],[s*36.5,53.2,s*pi/2]]){if(d)doors(a,b,yaw,9,3,.8,1.9,3.8);doors(a,b,yaw,9,3,7.6,1.7,3.6);both(e=>{const [u,v]=at({x:a,z:b,yaw},e*5.8,0);jewels(u,v,yaw,3,8,4,.8);});}
      box(pure,s*15.6,3.6,52,12,7.2,9);crown(s*15.6,52,12,9,7.2);dome(s*14.6,52,2.4,7.9,{drum:2.2,color:pure});row(k,wall(s*15.6,56.6,0,11),3,.7,2.2,4.8,{color:0x8e8c86,geo:round});
      dome(s*14.4,5.5,2.1,6.5,{color:pure});box(pure,s*14.4,3.2,4.5,12,6.4,7);
    });
    // Portal of the hall and the entrance pavilion.
    box(pure,0,5.6,6.5,15,11.2,13);crown(0,6.5,15,13,11.2);dome(0,9.4,5,11.9,{drum:3.2});doors(0,13,0,13,3,.8,2.4,6.2);
    box(pure,0,6,52.4,19.5,12,17.4);crown(0,52.4,19.5,17.4,12);dome(0,53.6,4.4,12.7,{drum:2.8,color:pure});both(s=>both(e=>dome(s*7.4,53.6+e*6.2,1.1,12.7,{drum:1.3,color:pure})));
    for(const [z,yaw] of [[61.1,0],[43.7,pi]]){doors(0,z,yaw,15,3,.6,2.6,6);jewels(0,z,yaw,15,4,8.2,.85);}
    // Four minarets: square, octagon, fluted shaft, lantern and gold finial.
    for(const [x,z] of [[22.1,15.6],[22.1,47],[-22.3,15.6],[-22.3,47]]){
      box(pure,x,10.5,z,6.4,21,6.4);k.shape(octagon,pure,x,22.4,z,6.7,3,6.7);k.shape(octagon,pure,x,28.5,z,5.4,10,5.4);
      for(const [y,w] of [[33.4,8],[46.4,6],[57.2,4.2]]){if(!d&&y>50)continue;if(d)k.shape(octagon,marble,x,y-1,z,w*.82,1.2,w*.82);k.shape(octagon,pure,x,y,z,w,.6,w);if(d)range(8,i=>{const a=i*pi/4;k.frame(x+Math.sin(a)*w*.45,z+Math.cos(a)*w*.45,a)(0xc9a24a,0,y+1.1,0,w*.37,.14,.12);k.box(0xc9a24a,x+Math.sin(a+pi/8)*w*.48,y+.8,z+Math.cos(a+pi/8)*w*.48,.12,1.2,.12);});}
      k.shape(octagon,pure,x,39.8,z,4.2,12.6,4.2);k.shape(drum,pure,x,51.8,z,3.1,10.4,3.1);k.shape(octagon,pure,x,59,z,1.9,3.4,1.9);
      if(d)range(4,i=>{const a=i*pi/2;for(const y of [9,15.4])row(k,wall(x+Math.sin(a)*3.2,z+Math.cos(a)*3.2,a,4),1,y,1.2,2.6,{color:0x70644a,trim:marble,geo:round});});
      if(d)k.shape(rock,gold,x,61.6,z,1.7,2,1.7);k.shape(ratna,gold,x,62.4,z,.8,3.6,.8);
    }
  }

  return [
    {group,id:'soloBalapan',name:'Stasiun Solo Balapan',kind:'transit',h:19,parts:['balapanPeron'],pad:3,draw:balapan,view:{zoom:66,bearing:28,pitch:18}},
    {group,id:'kratonSolo',name:'Keraton Surakarta · Sangga Buwana',alias:['Karaton Surakarta','Keraton Surakarta Hadiningrat','Panggung Sangga Buwana'],kind:'culture',h:30.5,parts:['sanggaBuwana','sewakaSolo'],pad:2,draw:kratonSolo,view:{zoom:74,bearing:178,pitch:20}},
    {group,id:'mangkunegaran',name:'Pura Mangkunegaran',alias:['Pendhapa Ageng'],kind:'culture',h:17.2,parts:['mangkuPringgitan','mangkuKiri','mangkuKanan','mangkuDalem','mangkuTaman'],pad:4,draw:mangku,view:{zoom:74,bearing:6,pitch:20}},
    {group,id:'zayedSolo',name:'Masjid Raya Sheikh Zayed',alias:['Masjid Sheikh Zayed Solo'],kind:'culture',h:66.5,pad:5,draw:zayed,view:{zoom:118,bearing:34,pitch:24}}
  ];
}
