import { at, sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, round, row, steps, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    tuguJogja:[390888,177055,-.1,10,10,15,[[-5,-5,5,-5,5,5,-5,5]]],
    terasMalioboro:[390585.1,178799.8,1.4876,23.5,54.9,15,[[11.7,-27.4,-11.7,-27.4,-11.7,27.4,11.7,27.4]]],
    beringharjo:[390714.1,178805.2,-1.7001,71.5,58.9,13,[[-35.7,29.4,35.7,29.4,33.7,-29.4,-34.6,-27.3]]],
    kratonYk:[390576.7,179541.3,3.0324,52.2,49.6,12,[[26.1,-24.8,12.9,-24.8,12.8,-1.7,-4.6,-1.7,-4.6,-24.7,-26,-24.7,-26.1,24.8,26,24.8]]],
    sitiHinggilYk:[390565.3,179624.9,3.0024,39.2,45.6,12,[[10,22.8,19.5,22.7,19.6,-22.8,-19.6,-22.4,-19.6,22.6,-10.8,22.7]]],
    // Two walled courts between the gates: Kamandungan and Srimanganti.
    kebenYk:[390552,179706,3.0367,110,96,9,[[53,46,-54.5,46,-54.5,-48,53,-48]]],
    jeneYk:[390497.5,179763.1,1.4143,22.4,38.5,9,[[11.2,13.5,11.2,-19.2,-11.2,-19.3,-11.2,13.6,-3.4,13.7,-3.4,19.2,5.8,19.3,5.8,13.5]]],
    kedhatonYk:[390504.7,179791.9,1.4161,32,86.6,15,[[14,-43.3,-15.5,-43.3,-15.5,42.5,14,42.5]]],
    tamanSari:[389996.5,180046,2.9531,26,79,12,[[13.5,38,-12.5,38,-12.5,14,-55.5,14,-55.5,-17,-12.5,-17,-12.5,-41,13.5,-41]]],
    pulauKenanga:[390091.6,179929.7,2.9559,51,16.5,10,[[25.5,-8.3,-25.4,-8.3,-25.5,8.3,25.4,8.3]]],
    sumurGumuling:[390018.1,179914.1,2.4401,21.5,21.4,6,[[1.6,-10.7,-5.5,-9.2,-10.1,-3.5,-10.1,3.7,-5.6,9.3,1.5,10.7,7.6,7.7,10.8,1.6,9.7,-5,4.8,-9.7]]],
    yogyaKA:[390503.2,177755.1,1.4784,22.3,88.3,15,[[11.1,-44.1,-11.1,-44.1,-11.1,23.2,-7.9,23.2,-7.9,44.1,7.3,44.1,7.3,23.8,11.1,23.8]]],
    yogyaSelatan:[390458.4,177803.8,-.0707,139.4,31.5,8,[[69.7,-15.7,-69.7,-15.7,-69.7,7.8,-2.5,7.8,-2.5,14.6,11.3,14.6,11.4,4.9,32,5,31.9,15.7,40.7,15.7,40.7,14.1,68.1,14.1,68.1,-11.4]]],
    yogyaPeron:[390468.8,177775.1,-.0717,214.7,27.5,8,[[-107.2,-11.6,-107.4,13.1,107.3,13.7,107.4,-10.7,56.1,-13.7,-59.4,-13.2]]],
    yogyaUtara:[390457.7,177735.7,-.0745,204,19.3,8,[[-59.2,-9.7,-59.2,-3.7,-101.9,-3.9,-102,1.1,-29.3,1.5,-29.3,9.5,2.8,9.7,71.5,4.4,101.9,7.8,102,-9.7]]]
  };
}

export function rows({ group, pi, tau, white, tile, slate, gold, dark, glass, green, grass, paving, drum, octagon, cone, ratna, rock, disc, on, water, range, both, joglo, hall, gableFront, canopy }){
  // Tugu Pal Putih, 15 m, rebuilt in 1889: white with gilded panels.
  function tugu(k){
    const {box}=k;
    k.shape(drum,0x685349,0,.68,0,11.2,.18,11.2);
    k.shape(drum,0xc1985e,0,.8,0,10.5,.09,10.5);
    k.shape(drum,0x754e38,0,.87,0,10.1,.08,10.1);
    if(k.detail)range(24,i=>{
      const f=k.frame(0,0,i*pi/12);
      f(0x393838,0,1.22,5.2,.14,.9,.14);f(gold,0,1.71,5.2,.17,.12,.17);
    });
    for(const [y,w,h] of [[.2,6.4,.5],[.7,5.4,.5],[1.2,4.6,.4]])box(white,0,y+h/2,0,w,h,w);
    const taper=(y0,y1,a,b,c=white)=>range(4,i=>{
      const f=i*pi/2,p=(u,r,y)=>[Math.cos(f)*u+Math.sin(f)*r,y,-Math.sin(f)*u+Math.cos(f)*r];
      facet(k,c,[p(-a,a,y0),p(a,a,y0),p(b,b,y1),p(-b,b,y1)],[Math.sin(f),0,Math.cos(f)]);
    });
    taper(1.6,3.1,2,1.65);box(gold,0,3.15,0,3.45,.14,3.45);
    box(white,0,4.4,0,2.9,2.4,2.9);
    range(4,i=>{
      const f=k.frame(0,0,i*pi/2);
      f(gold,0,4.4,1.45,1.5,1.7,.16);f(white,0,4.4,1.5,1.05,1.2,.18);f(gold,0,4.4,1.56,.35,.5,.16);
      f(gold,0,5.72,1.6,3.3,.16,.18);
      if(k.detail){range(4,j=>f(gold,0,6.9+j*1.05,1.02-j*.12,.16,.5,.16));range(5,j=>f(gold,(j-2)*.7,5.95,1.6,.34,.3,.14));}
    });
    box(white,0,5.75,0,3.3,.45,3.3);box(white,0,6.1,0,2.7,.4,2.7);
    taper(6.3,11,1.05,.55);
    k.shape(octagon,white,0,11.15,0,1.7,.5,1.7);k.shape(octagon,gold,0,11.45,0,1.95,.14,1.95);k.shape(octagon,white,0,11.75,0,1.4,.5,1.4);
    range(8,i=>k.shape(ratna,gold,Math.sin(i*pi/4)*.8,11.5,Math.cos(i*pi/4)*.8,.3,.6,.3));
    // Twisted spire like a unicorn's horn.
    k.shape(cone,white,0,13.5,0,1,3,1);
    range(k.detail?14:4,i=>{const n=k.detail?14:4,t=i/n;k.shape(octagon,gold,0,12.05+t*2.9,0,1.02-t*.9,.09,1.02-t*.9,i*.4);});
  }

  // Teras Malioboro 1: a frame of battered cream piers before a glazed gable.
  function teras(k){
    const {box}=k,sand=0xe2cfae,roof=0x9aa1a4;
    box(0xd8d2c6,0,4.8,-5,23,9.6,44);
    pitched(k,0,-3.6,47,24.4,9.8,5,roof,pi/2);
    pitched(k,0,-5,38,5,14.9,1,0x6b7276,pi/2);box(dark,0,14.4,-5,3.6,1.6,37);
    facet(k,0x5d7d8a,[[-11,9.6,19.4],[11,9.6,19.4],[0,14.3,19.4]],[0,0,1]);
    both(s=>{k.beam(0x4a4541,[s*12.2,9.9,20],[0,15,20],.45);row(k,wall(s*11.5,-5,s*pi/2,42),9,2,3,5,{color:glass});});
    for(const u of [-6.6,-3.3,0,3.3,6.6])box(0xe9e6de,u,9.4+(11-Math.abs(u))*.21,19.6,.16,(11-Math.abs(u))*.42,.16);
    box(glass,0,3.2,19.5,21,5.8,.4);
    box(sand,0,7.2,23.3,23,1.3,2);box(0xf2ecdf,0,6.45,21.5,22,.25,4);
    // Piers lean inwards at the top.
    for(const u of [-10.6,-7,-3.4,3.4,7,10.6]){
      const tall=Math.abs(u)<4?9.6:8,b=.95;
      for(const [n,q] of [[[0,0,1],[[-b,25.4],[b,25.4]]],[[1,0,0],[[b,25.4],[b,22.4]]],[[-1,0,0],[[-b,25.4],[-b,22.4]]]])
        facet(k,sand,[[u+q[0][0],0,q[0][1]],[u+q[1][0],0,q[1][1]],[u+q[1][0],tall,q[1][1]-(q[1][1]>25?1.1:0)],[u+q[0][0],tall,q[0][1]-(q[0][1]>25?1.1:0)]],n);
      box(sand,u,tall+.1,23.3,2.3,.4,2.4);
    }
    box(sand,0,8.6,23.3,7,2,1.8);if(k.detail)range(13,i=>box(sand,(i-6)*.55,9.95,24,.36,.4,.4));
    sign(k,wall(0,24.3,0,8),'teras malioboro',8.55,.56,'#6b4a2c',.12);
    box(dark,0,2.2,19.8,4.6,4.2,.4);
    range(5,i=>box(0xe8e4da,0,.15+i*.15,23.4-i*.35,6,.3+i*.3-.02*i,4.8-i*.7));
  }

  // Pasar Beringharjo: white art deco front with louvred towers, long market roofs.
  function pasar(k){
    const {box}=k,roof=0x7d8386;
    box(0xdedacf,0,3.6,-3,68,7.2,52);
    range(5,i=>{pitched(k,(i-2)*13.6,-3,53,13,7.4,2.6,roof,pi/2);box(0x676d70,(i-2)*13.6,10.3,-3,2.6,.8,48);});
    box(white,0,3.2,25.6,68,6.4,5);box(0xd8d2c2,0,6.6,25.8,69,.5,5.8);
    both(s=>{
      row(k,wall(s*22.5,28.1,0,24),6,.4,3,3,{color:0x6a5a4a});box(0xe7e1d2,s*22.5,4.4,29,24,.25,2);
      box(white,s*5.8,6.2,25.6,6.6,12.4,7);box(white,s*5.6,12.5,25.8,8,.5,8.4);
      row(k,wall(s*5.8,29.1,0,6.6),3,7.5,1.1,3.8,{color:0xb9b7ad,trim:0xffffff});
      if(k.detail)range(9,i=>box(white,s*5.8,7.7+i*.43,29.45,5.4,.12,.2));
      box(white,s*10,2.8,28.2,3,5.6,2);box(0x4b443c,s*6.1,2.6,29.4,2,2.6,.3);
    });
    box(white,0,5.4,25,6,10.8,5);box(dark,0,2,28,4.4,4,.6);
    // Low gabled porch.
    pitched(k,0,29.3,4,17,5.3,1.7,0xeeeae0,pi/2);gableFront(k,0,31.1,16.6,5.25,1.7,white,.3);
    both(s=>k.beam(white,[s*8,5.2,30.8],[s*4.4,3.4,29.2],.22));
    box(dark,0,9.4,29.5,8.6,2.6,.35);
    sign(k,wall(0,29.7,0,8),'Pasar Beringharjo',9.8,.9,'#ffffff',.06);sign(k,wall(0,29.7,0,8),'Jl. Margo Mulyo, Yogyakarta',8.7,.5,'#ffffff',.06);
    k.shape(ratna,dark,0,10.7,29.5,1.6,1,.4);
  }

  // Keraton Yogyakarta from the northern square to the Kedhaton.
  function kratonYogya(k,p){
    const {box}=k,pale=0xe8eadf;
    // Pagelaran: a wide hall with a pedimented porch and two wings.
    joglo(k,0,11.6,50,24,5.2,4.6,tile,{skirt:.45,low:1.8,post:green,rim:pale});
    both(s=>joglo(k,s*19.3,-12.8,12.4,22,4.8,2.6,tile,{skirt:.4,low:1.2,post:green,rim:pale}));
    gableFront(k,0,25.6,15.5,7.1,3.6,white,.8);box(white,0,6.3,25.4,16.6,1.7,1.4);box(green,0,7.2,25.4,17,.2,1.7);box(green,0,5.5,25.4,16.8,.14,1.6);
    k.shape(disc,gold,0,8.4,26.1,1.5,1.7,.2);
    both(s=>{k.beam(green,[s*7.9,7.2,26],[0,10.8,26],.16);k.beam(gold,[s*1,8,26.15],[s*4.2,7.6,26.15],.13);for(const e of [6.2,7.9]){k.shape(drum,white,s*e,2.9,25.4,.8,5.4,.8);box(green,s*e,5.2,25.4,1.1,.5,1.1);}k.shape(ratna,white,s*8.2,7.4,25.4,.7,1.3,.7);});
    // Siti Hinggil, the high terrace.
    const a=on(k,p,'sitiHinggilYk');
    a.box(0xcfc8b6,0,.8,0,38.6,1.6,44.6);a.box(white,0,1.7,22,38.6,1.4,.5);
    joglo(a,0,-3,33,34,6.4,5.6,slate,{skirt:.36,low:1.5,post:green,rim:tile,floor:1.8});
    joglo(a,0,18.4,9,6,5.4,2.2,slate,{skirt:.4,low:.8,post:green,floor:1.8});
    steps(a,wall(0,22.3,0,9),7,5,1.6,0,.4);
    // Keben court with Bangsal Ponconiti, then Srimanganti and Trajumas.
    const b=on(k,p,'kebenYk');
    const run=(x0,z0,x1,z1,h=3.6)=>{const l=Math.hypot(x1-x0,z1-z0),g=b.frame((x0+x1)/2,(z0+z1)/2,Math.atan2(z0-z1,x1-x0));g(white,0,h/2,0,l,h,.7);g(0xd8d3c6,0,h+.15,0,l+.2,.3,1.1);};
    run(52,44,5,44);run(-8,44,-53,44);run(52,-7,1.4,-7);run(-11.4,-7,-53,-7);run(52,-46,3,-46);run(-9,-46,-20,-46);run(52,44,52,33);run(52,25,52,-46);run(-53,44,-53,33);run(-53,25,-53,-24);
    const gate=(x,z)=>{both(s=>b.box(white,x+s*3.6,2.8,z,2.4,5.6,5));b.box(white,x,5.2,z,9.6,1.2,4.4);hipped(b,x,z,9,5.4,5.8,2.6,slate,{over:.9});b.box(0x7a4a2e,x,2.3,z-.4,4.8,4.4,.3);gableFront(b,x,z+3.2,5,5.8,1.7,white,.3);b.box(gold,x,6.4,z+3.45,.9,.8,.16);};
    gate(-1.5,42);gate(-5,-7);gate(-3,-45);
    joglo(b,-3,13.5,25,20,4.2,3.4,tile,{skirt:.5,low:1.6,post:green});joglo(b,-3.6,.8,13,7,4,1.4,tile,{skirt:.4,low:.9,post:green});
    joglo(b,20,-26,25,26,4.6,4.6,slate,{skirt:.4,low:1.4,post:green,rim:tile});joglo(b,-26.2,-30.4,20,17,4.4,3.6,slate,{skirt:.4,low:1.2,post:green});
    if(k.detail)for(const [x,z] of [[33,30],[33,14],[22,20],[-33,28],[-32,12],[-42,22],[38,-14],[-45,-16]])b.tree(x,z,9);
    // Yellow house, Bangsal Kencana and Dalem Prabayeksa.
    const c=on(k,p,'jeneYk');
    hall(c,0,-3,21,31.6,5.6,2.6,0xf0dfa4,0xc48a63,5,{cut:.45});c.box(0x55666c,0,8,-3,9,1,18);
    hall(c,1.2,16.4,8,5,4.6,1.6,0xf0dfa4,0xc48a63,3);
    const d=on(k,p,'kedhatonYk');
    joglo(d,-1,-22.4,28,41,5,7.6,slate,{skirt:.28,low:1.3,walls:0xe9dfc2,rim:tile});row(d,wall(13,-22.4,pi/2,38),8,.8,1.6,2.8,{color:0x3f5a45});
    hipped(d,-1,5.5,27,12,5,3,slate,{over:.8});d.box(0xe9dfc2,-1,2.5,5.5,25,5,10);
    joglo(d,-1,28,27,26,4.6,5.6,slate,{skirt:.42,low:1.5,post:0x7a3d2a,rim:0xe6cf86});
  }

  // Taman Sari: walled baths, the tower between the pools and the gate courts.
  function tamanSari(k,p){
    const {box}=k,plaster=0xd9c3a9,old=0xb99a80,pale=0xe9dfcf,shingle=0xcfc4b2;
    box(0xb9ab95,.5,.15,-1.5,25,.3,78);
    const pool=(x,z,w,d)=>{box(pale,x,.45,z,w+2.4,.5,d+2.4);water(k,x,z,w,d,.72);if(k.detail)both(s=>range(4,i=>{k.shape(ratna,old,x+s*(w/2+1.7),.6,z+(i/3-.5)*d,1.1,1,1.1);k.shape(rock,0x4d7a3c,x+s*(w/2+1.7),1.9,z+(i/3-.5)*d,1.3,1.2,1.3);}));range(2,i=>k.shape(ratna,0x8a7a68,x+(i-.5)*w*.55,.7,z,1.6,.7,1.6));};
    pool(-.5,17.1,14,18.5);pool(-.5,-5,11.5,14.5);pool(-.5,-29.3,10.5,9);
    const run=(x0,z0,x1,z1,h=4.6)=>{const l=Math.hypot(x1-x0,z1-z0),g=k.frame((x0+x1)/2,(z0+z1)/2,Math.atan2(z0-z1,x1-x0));g(old,0,h/2,0,l,h,1);g(pale,0,h+.15,0,l+.2,.35,1.5);};
    run(12.5,37,12.5,1.6);run(12.5,-6,12.5,-39.6);run(-11.6,37,-11.6,1.5);run(-11.6,-4.5,-11.6,-39.6);run(-11.6,-39.6,12.5,-39.6);
    // Changing rooms at the north end, tower wing between the pools.
    box(plaster,-.5,2.4,33.4,20,4.8,6);pitched(k,-.5,33.4,20.6,7.4,4.8,2.4,pale);row(k,wall(-.5,30.4,pi,18),4,1,1.4,2.2,{color:dark});
    box(plaster,-.5,2.2,-16.6,20,4.4,6);hipped(k,-.5,-16.6,20,6,4.4,1.9,shingle,{over:.5});
    box(pale,-.5,5.6,-16.8,5.6,11.2,5.4);box(plaster,-.5,8,-16.8,6.1,.35,5.9);box(plaster,-.5,11.2,-16.8,6.3,.4,6.1);hipped(k,-.5,-16.8,5.6,5.4,11.4,2,shingle,{over:.6});
    for(const yaw of [0,pi]){
      const s=yaw?-1:1,z=-16.7+s*4.3;
      row(k,wall(-.5,-16.8+s*2.7,yaw,5),1,8.8,1.3,1.5,{color:dark,trim:white});row(k,wall(-.5,-16.8+s*2.7,yaw,5),1,6.4,1.1,1.2,{color:dark,trim:white});
      box(pale,-.5,2.3,z,4.6,4.6,2.6);gableFront(k,-.5,z+s*1.2,5.4,4.6,2.2,pale,.5);row(k,wall(-.5,z+s*1.3,yaw,4),1,.6,1.6,2.8,{color:dark,geo:round,trim:white});
      steps(k,wall(-.5,z+s*1.4,yaw,3),2.6,4,.9,0,.4);both(e=>row(k,wall(-.5+e*6.6,-16.6+s*3,yaw,6),2,1,1.1,1.7,{color:dark,trim:pale}));
    }
    // Carved gates in the long walls.
    const gate=(j,x,z,yaw,w=6.4,h=5.4)=>{
      const f=j.frame(x,z,yaw),q={x,z,yaw};
      both(s=>{f(old,s*w*.34,h/2,0,w*.32,h,3);f(pale,s*w*.42,h+.4,0,w*.16,.9,2.4);});f(old,0,h-.6,0,w,1.2,3);
      for(const s of [1,-1]){
        const v=(u,y)=>{const [a,b]=at(q,u,s*1.55);return [a,y,b];},n=[Math.sin(yaw)*s,0,Math.cos(yaw)*s];
        facet(j,pale,[v(-w*.36,h),v(w*.36,h),v(w*.12,h+1.9),v(0,h+2.9),v(-w*.12,h+1.9)],n);
        row(j,wall(...at(q,0,s*1.5),yaw+(s<0?pi:0),3),1,.3,w*.34,h*.68,{color:dark,geo:round,trim:pale,out:.05});
        const [a,b]=at(q,0,s*1.65);j.shape(rock,old,a,h+.9,b,1.6,1.5,.6,yaw);
      }
      pitched(j,...at(q,0,0),2.6,w*.66,h+.1,2.4,shingle,yaw+pi/2);
    };
    gate(k,12.2,-2.4,pi/2);gate(k,-14.2,-1.4,pi/2,7);
    for(const [x,z] of [[-22.9,8],[-37.3,8],[-21.1,-11],[-37.1,-10]]){box(pale,x,2,z,6.6,4,6.6);hipped(k,x,z,6.6,6.6,4,2.6,shingle,{over:.7});for(const yaw of [0,pi])row(k,wall(x,z+(yaw?-3.3:3.3),yaw,6),1,.4,1.5,2.6,{color:dark,trim:white});}
    box(grass,-29.5,.1,-1.2,31,.2,28);box(paving,-29.5,.25,-1.4,31,.2,3);
    gate(k,-49.5,-1.2,pi/2,11,6.6);both(s=>{box(pale,-49.5,2.4,-1.2+s*7.2,8,4.8,4);steps(k,wall(-45,-1.2+s*7,pi/2,3),2.6,6,4,.4,.5);});
    // Ruined water palace on its hill and the ring-shaped mosque.
    const a=on(k,p,'pulauKenanga'),brick=0xa98468;
    const ruin=(x,z,w,d,h)=>{
      for(const [u,v,l,t] of [[0,d/2,w,0],[0,-d/2,w,0],[w/2,0,d,1],[-w/2,0,d,1]]){
        const g=a.frame(x+u,z+v,t*pi/2),n=Math.max(1,Math.round(l/4));
        g(plaster,0,h*.18,0,l,h*.36,.9);g(plaster,0,h*.92,0,l,h*.16,.9);g(brick,0,h*.5,0,l,.35,1.2);
        range(n+1,i=>g(plaster,(i/n-.5)*(l-1.3),h*.6,0,1.4,h*.5,.9));
        if(k.detail)range(Math.round(l/1.7),i=>g(brick,(i+.5)*1.7-l/2,h+.1+(i*7%5)*.13,0,1.6,.3+(i*7%5)*.26,.8));
      }
    };
    a.box(0x9c8a72,0,.4,0,50,.8,16);
    for(const [x,w,h] of [[-19.5,10,8.6],[-7.5,12,7],[7,14,9.4],[19.8,9.6,7.8]])ruin(x,0,w,12.6,h);
    const b=on(k,p,'sumurGumuling'),n=k.detail?20:10,ringAt=(r,i,y)=>[Math.sin(i/n*tau)*r,y,Math.cos(i/n*tau)*r];
    range(n,i=>{
      const m=(i+.5)/n*tau,o=[Math.sin(m),0,Math.cos(m)];
      for(const [r,s] of [[10.2,1],[4.6,-1]])facet(b,old,[ringAt(r,i,0),ringAt(r,i+1,0),ringAt(r,i+1,5.4),ringAt(r,i,5.4)],o.map(v=>v*s));
      facet(b,shingle,[ringAt(10.7,i,5.2),ringAt(10.7,i+1,5.2),ringAt(7.4,i+1,7),ringAt(7.4,i,7)]);
      facet(b,shingle,[ringAt(4.2,i,5.4),ringAt(4.2,i+1,5.4),ringAt(7.4,i+1,7),ringAt(7.4,i,7)]);
      if(i%2)b.frame(o[0]*10.1,o[2]*10.1,m)(dark,0,3.4,0,1.1,1.6,.4);
    });
    // Four stairs meet above the well.
    range(4,i=>range(6,j=>b.frame(0,0,i*pi/2+pi/4)(plaster,0,.25+j*.25,3.9-j*.45,1.2,.5+j*.5,.45)));b.box(plaster,0,2.9,0,2.6,.4,2.6);
  }

  // Stasiun Yogyakarta: the art deco front looks east from the island between
  // the tracks; brown train sheds behind it, a flat modern hall to the south.
  function yogya(k,p){
    const {box}=k,rust=0x8a5a3c,zinc=0xb9bcba;
    box(white,-.3,4.9,36,15.2,9.8,16.2);box(white,-.3,5.3,43.8,6.6,11.4,1.2);
    facet(k,white,[[-3.6,11,44.4],[3,11,44.4],[2.4,11.6,44.4],[-.3,12,44.4],[-3,11.6,44.4]],[0,0,1]);facet(k,white,[[-3.6,11,43.2],[3,11,43.2],[2.4,11.6,43.2],[-.3,12,43.2],[-3,11.6,43.2]],[0,0,-1]);
    box(0xdcdad2,-.3,9.9,36,15.7,.3,16.8);
    both(s=>{const f=wall(-.3+s*5.4,44.1,0,3.6);row(k,f,3,1.2,.7,1.9,{color:0x3f4a48,step:1.1});row(k,f,3,4,.75,3.4,{color:0xc3c8c6,trim:white,step:1.1});box(white,-.3+s*3.7,5.6,44.5,.7,11.2,.8);});
    row(k,wall(-.3,44.4,0,5),6,5,.5,2.8,{color:0x3b4433,step:.72});box(0xeceae2,-.3,4.5,45.2,5.6,.35,1.8);box(0x4a3a28,-.3,1.7,44.5,4,3.3,.3);
    sign(k,wall(-.3,44.4,0,8),'YOGYAKARTA',8.9,.95,'#c2562f',.14);
    // Old island building and its great shed.
    box(white,0,3.6,-10,20,7.2,66);both(s=>row(k,wall(s*10,-10,s*pi/2,64),k.detail?14:7,.4,2.2,4.4,{color:glass,trim:white,geo:round}));
    pitched(k,0,-12,58,23,9.4,4.6,rust,pi/2);box(0x744a31,0,13.8,-12,4,.9,52);both(s=>box(0xd7d3c8,s*9.6,8.3,-12,.5,2.3,58));
    pitched(k,0,21,11,20,8,3,zinc,pi/2);
    const a=on(k,p,'yogyaUtara');
    canopy(a,-2.3,-98,100,6.4,5.6,zinc);canopy(a,-9.1,-54,100,4.6,5.4,zinc,.3);canopy(a,4.8,4,70,4,5.8,zinc,1);
    const slab=(j,x,z,w,d,y,rise,c)=>{for(const s of [1,-1])facet(j,c,[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y+rise,z+d/2],[x-w/2,y+rise,z+d/2]].map(q=>[q[0],q[1]+(s>0?.3:0),q[2]]),[0,s,0]);j.box(0x5d4334,x,y+rise+.1,z+d/2,w,.7,.3);j.box(0x5d4334,x,y+.1,z-d/2,w,.7,.3);};
    slab(a,14,-1,58,17.5,7.2,1.8,rust);slab(a,-14,-1,24,17,7.4,.6,zinc);
    const b=on(k,p,'yogyaPeron');
    canopy(b,-6.5,-104,104,3.6,5.6,zinc,.2);canopy(b,-.1,-104,104,5.2,5.6,zinc,.8);canopy(b,6.1,-104,104,5.4,5.6,zinc,1);canopy(b,12.2,-104,104,3.8,5.6,zinc,2);
    slab(b,24,-4,62,17,9,-1.8,rust);
    if(k.detail)range(6,i=>b.box(0xe6e2d4,0+i*9,8.9,-4,1.2,.5,9));
    // Southern hall, skylights and the forecourt canopy with free letters.
    const c=on(k,p,'yogyaSelatan'),pale=0xdfe1de;
    c.box(0xcdd3d3,-1,2.8,-5,132,5.6,17);c.box(pale,-1,5.9,-5,137,.7,20.6);row(c,wall(-1,3.5,0,130),k.detail?26:12,.5,3.8,3.6,{color:glass});
    if(k.detail)range(20,i=>c.box(0x37474d,-64+i*3.4,6.35,-12,2.4,.3,2.6));
    c.box(pale,4.4,5,9,13.4,.6,10.4);both(s=>c.box(white,4.4+s*5.5,2.4,13,.7,4.8,.7));
    c.box(white,50,6.6,9.4,35,1.3,9);c.box(0x4b4f50,50,7.4,8.4,16,.7,6);
    range(5,i=>c.box(0xe9ebe8,35+i*7.5,3,12.6,.9,6,.9));
    sign(c,wall(50,13.9,0,30),'STASIUN YOGYAKARTA',8.2,1.7,'#dfe6ea',.05);
  }

  return [
    {group,id:'tuguJogja',name:'Tugu Yogyakarta',alias:['Tugu Pal Putih Yogyakarta','Tugu Jogja','Tugu Pal Putih'],kind:'landmark',h:15.5,pad:20,keep:(u,v)=>Math.hypot(u,v)<20,draw:tugu,view:{zoom:24,bearing:24,pitch:32}},
    {group,id:'terasMalioboro',name:'Teras Malioboro 1',alias:['Malioboro'],kind:'market',h:16.5,pad:2,draw:teras,view:{zoom:52,bearing:66,pitch:18}},
    {group,id:'beringharjo',name:'Pasar Beringharjo',kind:'market',h:13,pad:3,draw:pasar,view:{zoom:70,bearing:-76,pitch:20}},
    {group,id:'kratonYk',name:'Keraton Yogyakarta',alias:['Karaton Ngayogyakarta Hadiningrat','Bangsal Pagelaran'],kind:'culture',h:15.5,parts:['sitiHinggilYk','kebenYk','jeneYk','kedhatonYk'],pad:2,draw:kratonYogya,view:{zoom:120,bearing:160,pitch:26}},
    {group,id:'tamanSari',name:'Taman Sari Yogyakarta',alias:['Taman Sari Water Castle','Water castle Tamansari','Tamansari'],kind:'culture',h:14,parts:['pulauKenanga','sumurGumuling'],pad:2,draw:tamanSari,view:{zoom:62,bearing:-158,pitch:32}},
    {group,id:'yogyaKA',name:'Stasiun Yogyakarta',alias:['Stasiun Tugu Yogyakarta','Stasiun Tugu'],kind:'transit',h:15.5,parts:['yogyaSelatan','yogyaPeron','yogyaUtara'],pad:3,draw:yogya,view:{zoom:88,bearing:62,pitch:20}}
  ];
}
