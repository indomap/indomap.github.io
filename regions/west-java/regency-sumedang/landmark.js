import { mass } from '../../../src/models/state-companies/kit.js';
import { at, local, sign } from '../../../src/models/bsd-landmarks.js';
import { embankment, facet, hipped, raised, round, row, spot, steps, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    jatigede:[139328.5,74565,3.14159,1567,550,30,[[780.5,-265,398.5,-170,128.5,-90,28.5,-80,-231.5,-90,-241.5,-125,-321.5,-125,-326.5,-100,-571.5,-200,-761.5,-275,-783.5,-235,-571.5,-140,-391.5,-45,-331.5,-25,-326.5,275,-261.5,275,-246.5,65,-71.5,85,58.5,45,278.5,-75,428.5,-125,783.5,-225]]],
    alunSumedang:[120147,75003,0,128,114,14,[[-64,-57,57,-52,64,-46,62,30,58,41,46,52,33,56,-56,57,-61,53]]],
    masjidSmd:[120031.5,75000,0,49,52,28,[[-24.5,-26,24.5,-26,24.5,26,-24.5,26]]],
    geusanUlun:[120167.5,75159,-1.5708,32,45,12,[[-16,-22.5,16,-22.5,16,22.5,-16,22.5]]],
    bumiKaler:[120213,75151.5,0,24,25,9,[[-12,-12.5,12,-12.5,12,12.5,-12,12.5]]],
    // The map has the whole museum garden as one building.
    geusanTaman:[120204.5,75175,0,106,131,10,[[-28,-25,-17,-25,-16,-41,-4,-43,-1,-59,47,-65,53,62,-33,66,-35,2,-28,1]]]
  };
}

export function rows({ pi, white, clay, pane, dark, ball, drum, crest, roundtree, cushion, crb }){
  function jatigede(k,p){
    const {detail}=k,line=crest.map(c=>local(p,...c)),run=[0];
    for(let i=1;i<line.length;i++)run.push(run[i-1]+Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1]));
    const on=s=>{let i=1;while(i<line.length-1&&run[i]<s)i++;const t=(s-run[i-1])/(run[i]-run[i-1]);return line[i].map((v,j)=>line[i-1][j]+(v-line[i-1][j])*t);};
    // Along and across the bent crest instead of straight on.
    const warp=(s,v)=>{const [a,b]=[on(Math.max(0,s-45)),on(Math.min(run.at(-1),s+45))],l=Math.hypot(b[0]-a[0],b[1]-a[1]),c=on(s);return [c[0]-(b[1]-a[1])/l*v,c[1]+(b[0]-a[0])/l*v];};
    const bent={...k,ground:(s,v)=>k.ground(...warp(s,v)),m:Object.create(k.m,{vertex:{value:(s,y,v,...r)=>{const [a,b]=warp(s,v);k.m.vertex(a,y,b,...r);}}})};
    const rock=[0x7f796d,0x8b8478,0x787268],o=spot(p,139612,74632,pi-.03),mid=run.at(-1)-0;
    let gate=0,best=1e9;for(let s=0;s<mid;s+=4){const [a,b]=on(s),e=Math.hypot(a-o.x,b-o.z);if(e<best){best=e;gate=s;}}
    for(const [from,to] of [[0,gate-34],[gate+34,mid]]){
      embankment(bent,{from,to,top:15,width:12,up:{run:2.1,drop:6,colors:rock},down:{run:1.9,drop:9,colors:rock},road:0x6f7579});
      const n=Math.round((to-from)/(detail?24:80));
      for(let i=0;i<n;i++)for(const v of [-5.6,5.6]){
        const a=warp(from+(to-from)*i/n,v),b=warp(from+(to-from)*(i+1)/n,v);
        k.beam(0xe3e1d8,[a[0],15.8,a[1]],[b[0],15.8,b[1]],.3);
        if(detail&&i%2&&v>0){k.beam(0xaab0b0,[a[0],15,a[1]],[a[0],22,a[1]],.12);}
      }
    }
    // Concrete spillway: piers, radial gates and the chute down to the basin.
    const g=k.frame(o.x,o.z,o.yaw),q=(u,y,v)=>{const [a,b]=at(o,u,v);return [a,y,b];},grey=0xb9b5a8,pale=0xcfcbbd;
    g(grey,0,-18,-4,68,50,17);g(0x6f7579,0,14.4,-3,70,1.2,11);
    for(let i=0;i<5;i++){const u=(i-2)*16;g(pale,u,-4,8,3.4,38,30);g(pale,u,1,-17,3.4,28,12);}
    for(let i=0;i<4;i++){
      const u=(i-1.5)*16;
      for(let j=0;j<3;j++)facet(k,0x55646c,[q(u-6.3,-2+j*4,8-j*j*.9),q(u+6.3,-2+j*4,8-j*j*.9),q(u+6.3,2+j*4,8-(j+1)**2*.9),q(u-6.3,2+j*4,8-(j+1)**2*.9)],[0,.4,1]);
      if(detail)for(const s of [-1,1])k.beam(0xc23b30,q(u+s*6,3,8),q(u+s*6.4,5,19),.4);
    }
    const floor=[[8,-2,33],[24,-9,33],[60,-34,32],[104,-56,30],[190,-60,27],[268,-68,25],[304,-84,25],[330,-86,25]];
    for(let i=1;i<floor.length;i++){
      const [a,y,w]=floor[i-1],[b,h,x]=floor[i],foam=i===3||i===7;
      facet(k,i<3?0xa9a596:foam?0xeef3f0:0x4f6a63,[q(-w,y,a),q(w,y,a),q(x,h,b),q(-x,h,b)]);
      for(const s of [-1,1]){
        const t=i<4?11:14,b0=i<6?-12:-3,e=[[w,x,b0,b0],[w,x,t,t],[w+3,x+3,t,t],[w+3,x+3,b0,b0]].map(([m,n,c,d])=>[q(s*m,y+c,a),q(s*n,h+d,b)]);
        for(let j=1;j<4;j++)facet(k,j===2?pale:grey,[e[j-1][0],e[j-1][1],e[j][1],e[j][0]],j===2?[0,1,0]:[j===1?-s*Math.cos(o.yaw):s*Math.cos(o.yaw),0,0]);
      }
    }
    g(pale,0,-62,267,54,3,3);
    // Yellow gate house with maroon roofs on the piers, and its neighbours.
    const house=(u,v,w,d,y,h,roof=0x7a2430)=>{g(0xe0a93a,u,y+h/2,v,w,h,d);g(0x55302a,u,y+.6,v,w+.3,1.2,d+.3);const [a,b]=at(o,u,v);hipped(k,a,b,w,d,y+h,3.6,roof,{yaw:o.yaw,over:1.5,eave:0x5a1d25});for(const s of [-1,1]){const [m,n]=at(o,u,v+s*d/2);row(k,wall(m,n,o.yaw+(s>0?0:pi),w),Math.round(w/3.6),y+2,1.9,2.2,{color:pane,trim:0xf1ead8});}};
    house(0,15,66,9,15,5.4);
    g(pale,0,14.4,15,70,1.2,12);
    house(-28,-21,26,15,15,6);g(pale,-28,3,-21,28,24,17);
    g(0x2d62a6,-6,20,-13,1.2,10,1.2);g(0x2d62a6,4,20,-13,1.2,10,1.2);g(0x2d62a6,-1,25.4,-13,13,2.6,5);
    // Intake tower in the lake.
    const t=spot(p,139588,74686,pi-.03),f=k.frame(t.x,t.z,t.yaw);
    for(const a of [-1,1])for(const b of [-1,1])f(pale,a*4,-14,b*4,1.6,66,1.6);
    for(const y of [12,16.6])f(pale,0,y,0,11,.8,11);f(0xe0a93a,0,21,0,10,5,10);hipped(k,t.x,t.z,10,10,23.5,3,0x7a2430,{yaw:t.yaw,over:1.2});f(grey,0,15.4,26,2.4,.6,44);
  }

  // Alun-alun of Sumedang: the Lingga monument of 1922 between old trees, and the
  // great mosque with its green roofs in three tiers on the west side.
  function alunSmd(low,p){
    // The square lies just above the grass of the map.
    const k=raised(low,.6);const {box,shape,detail}=k,stone=0xc2ab7f,rubble=0x6d6a61,lawn=0x6f974f,green=0x1f6b4a;
    mass(k,p.path,-.9,.22,{style:'plain',wall:0xcabda4,roof:0xcdbfa6,parapet:0});
    for(const [u,v,w,d] of [[-42,-36,34,38],[-46,22,24,18],[-44,42,28,22],[-2,-6,0,0],[52,-22,14,46],[43,36,22,22],[14,-46,56,9]])if(w)shape(drum,lawn,u,.3,v,w,.3,d);
    shape(drum,lawn,-4,.32,-2,48,.3,44);shape(drum,0xcdbfa6,-4,.42,0,25,.3,25);
    // Curved terraces in the north-east, a paved stage and flags in the south.
    for(let i=0;i<4;i++)shape(drum,i%2?0xb8a98d:0xdfd4bd,31+i*2,.35+i*.3,-24+i*1.4,30-i*7,.4+i*.35,26-i*6);
    box(0x8d8a83,-6,.5,42,26,.6,12);box(0xb8a98d,-6,.8,46,18,.6,5);
    if(detail)for(const u of [-25,-21,-17,14,18,22])k.beam(0xd8dcdb,[u,0,53],[u,9,53],.12);
    // Lingga: a round terrace, four stairs and a copper dome.
    const x=-4,z=0;
    shape(drum,0x4e7a3a,x,.75,z,20,1,20);shape(drum,rubble,x,1.5,z,14.6,2.4,14.6);shape(drum,stone,x,2.8,z,15,.35,15);
    const n=detail?32:0;
    for(let i=0;i<n;i++){const a=i*2*pi/n;if(Math.abs(Math.sin(2*a))<.36)continue;box(stone,x+7.1*Math.cos(a),3.5,z+7.1*Math.sin(a),.42,1.1,.42);}
    if(detail)for(let i=0;i<4;i++)for(let j=0;j<4;j++){const a=i*pi/2+.24+j*.27,q=t=>[x+7.1*Math.cos(t),4.15,z+7.1*Math.sin(t)];k.beam(stone,q(a),q(a+.27),.26);}
    for(let i=0;i<4;i++){
      const a=i*pi/2,f=wall(x+7*Math.sin(a),z+7*Math.cos(a),a,4),g=k.frame(f.x,f.z,a);
      steps(k,f,3.6,detail?7:3,2.9,-.4,.6);
      for(const s of [-1,1])k.beam(stone,[...at(f,s*2.1,.2)].flatMap((v,j)=>j?[3.1,v]:[v]),[...at(f,s*2.1,4)].flatMap((v,j)=>j?[.3,v]:[v]),.34);
      if(detail){g(0xf1f0ea,0,6.2,-3.72,2.3,1.3,.14);g(0x8a7b5c,0,4.3,-3.8,5.8,.12,.1);}
    }
    shape(cushion,stone,x,2.9,z,6.4,5,6.4);box(stone,x,8,z,3.6,.9,3.6);shape(ball,0xa86f5c,x,8.4,z,2.7,2.7,2.7);
    {const k=low,{shape}=k;
    // Great mosque: it faces east, towards the square.
    const m=spot(p,120028.5,75000.5,pi/2),g=k.frame(m.x,m.z,m.yaw),h=(w,d,y,r,c)=>hipped(k,m.x,m.z,w,d,y,r,green,{yaw:m.yaw,over:1.3,cut:c,eave:0xe9efe6});
    g(0xd9d4c8,0,.5,3,50,1,44);
    g(white,0,3.6,0,31,5.4,31);h(31,31,6.4,6.6,.6);
    g(white,0,13.4,0,12.4,1.5,12.4);h(12.4,12.4,14.1,4,.62);g(white,0,18.5,0,5.6,1.3,5.6);h(5.2,5.2,19,4,1);
    const [a,b]=[m.x,m.z];shape(ball,0xd8a83a,a,23.4,b,1,1,1);k.beam(0xd8a83a,[a,23,b],[a,25.2,b],.14);
    if(detail)for(const w of [12.5,5.7])for(let i=0;i<4;i++)row(k,wall(a+w/2*Math.sin(i*pi/2),b+w/2*Math.cos(i*pi/2),i*pi/2,w),w>9?6:3,w>9?12.9:18.2,w/9,.8,{color:pane});
    // Wide porch with white arches on brown columns.
    g(white,0,6.6,15.5,46,2,15);g(0xe6e1d4,0,7.7,15.5,46.6,.4,15.6);g(0x3a3b36,0,3.3,9.6,44,4.6,.6);
    const [c,e]=at(m,0,22.8);
    row(k,wall(c,e,m.yaw,46),11,1.1,3.5,4.7,{geo:round,color:0x4a3a30,step:4.1});
    for(let i=0;i<12;i++){const u=(i-5.5)*4.1;g(0x6b3324,u,2.4,23.2,.7,2.8,.7);if(detail)g(white,u,4.3,23.2,1.1,1,.9);}
    sign(k,wall(c,e,m.yaw,46),'MASJID AGUNG SUMEDANG',6.8,1.05,'#a8783a',.4);
    for(const s of [-1,1]){const [u,v]=at(m,s*19,15.5);hipped(k,u,v,7,7,8,3.4,green,{over:.5,eave:0xe9efe6});shape(ball,0xd8a83a,u,11.6,v,.5,.8,.5);}
    }
    // Old trees.
    for(const [u,v,t] of [[-52,-45,13],[-38,-48,14],[-28,-38,13],[-50,-28,12],[-36,-24,12],[-20,-50,10],[-24,-14,11],[-20,8,12],[-8,-20,13],[8,-18,13],[16,-4,12],[12,14,12],[-6,20,12],[-54,24,11],[-42,28,12],[-50,44,13],[-36,46,12],[50,-42,11],[36,-48,11],[20,-48,11],[4,-50,11],[53,-28,11],[52,-12,11],[53,4,10],[48,30,12],[38,42,11],[52,20,10]])if(detail||t>12)roundtree(k,u,v,t);
  }

  // Srimanganti of 1706 with its arcade under a low metal roof, and the wooden
  // Bumi Kaler behind it.
  function geusan(k,p){
    const {box,detail}=k,wood=0x7b4a2f,metal=0x6f8f84,dadoes=0x3a3d3c;
    // The front, +z, looks west to the drive.
    box(white,0,2.7,3,30,5,32);box(dadoes,0,.6,3,30.3,1.2,32.3);box(white,0,2.7,-13,24,5,16);box(dadoes,0,.6,-13,24.3,1.2,16.3);
    hipped(k,0,7,29,17,5.2,6.2,clay,{over:.8});hipped(k,0,-9,24,27,5.2,5.6,0xb5532f,{over:.8});
    // Arcade: broad arches between stout round columns.
    const f=wall(0,19,0,30);
    row(k,f,8,1,2.7,3,{geo:round,color:dark,trim:white,step:3.6});
    facet(k,metal,[[-16.4,5.5,14],[16.4,5.5,14],[16.4,3.9,21.8],[-16.4,3.9,21.8]]);facet(k,0x55706a,[[-16.4,5.3,14],[16.4,5.3,14],[16.4,3.7,21.8],[-16.4,3.7,21.8]],[0,-1,0]);
    box(0x8d5a3a,0,3.75,21.7,32.8,.25,.16);
    if(detail)for(let i=-4;i<=4;i++){k.shape(drum,white,i*3.6,1.9,19.5,.9,3.8,.9);k.shape(drum,dadoes,i*3.6,.5,19.5,1.3,1,1.3);}
    // Windows with green sun roofs along both sides.
    for(const s of [-1,1]){
      const w=wall(s*15,3,s*pi/2,30),g=k.frame(w.x,w.z,w.yaw);
      row(k,w,5,1.5,1.7,2.6,{color:0x3f5a4c,trim:0xffffff,step:5.6});
      for(let i=-2;i<=2;i++){const q=(u,o,y)=>{const [a,b]=at(w,u,o);return [a,y,b];};facet(k,metal,[q(i*5.6-1.6,.1,4.7),q(i*5.6+1.6,.1,4.7),q(i*5.6+1.6,1.6,3.8),q(i*5.6-1.6,1.6,3.8)]);}
      g(0x6b6f6a,0,.25,.9,31,.5,1.6);
    }
    // Red and white sign at the corner of the ramp.
    k.frame(16.8,20.6,.5)(0xc8332b,0,2.6,0,1.9,4.6,.3);k.frame(16.8,20.6,.5)(0xf1efe8,-.25,2.2,.2,1.2,3.6,.2);box(0x9b9a94,13,.45,22.6,8,.5,1.8);
    sign(k,wall(0,21.8,0,32),'MUSEUM PRABU GEUSAN ULUN',4.65,.8,'#f7f3e4',.2);
    // Pavilions and old trees of the garden, after satellite imagery.
    for(const [X,Z,w,d,h] of [[120192,75189,11.6,18.5,3.6],[120212,75183.5,17,11.6,3.6],[120238,75207,15,8.4,3.2],[120239,75153.5,6.6,6.6,2.8],[120186.6,75131,5,19,3]]){
      const o=spot(p,X,Z,0),g=k.frame(o.x,o.z,o.yaw);
      g(0xa9a79c,0,.2,0,w,.4,d);
      if(w>7){g(white,0,h/2,0,w-2,h,d-2);g(dadoes,0,.5,0,w-1.8,1,d-1.8);for(const s of [-1,1])row(k,wall(...at(o,0,s*(d/2-1)),o.yaw+(s>0?0:pi),w-2),Math.round(w/4),1.2,1.5,1.9,{color:0x4aa278,trim:wood});}
      for(const a of [-1,1])for(const b of [-1,1])g(wood,a*(w/2-.3),h/2,b*(d/2-.3),.28,h,.28);
      hipped(k,o.x,o.z,w,d,h,Math.min(w,d)*.3,clay,{yaw:o.yaw,over:.4,eave:0x6b4630});
    }
    for(const [i,[X,Z]] of [[195,132],[194,152],[196,166],[204,170],[230,162],[232,140],[246,150],[246,168],[234,176],[246,186],[232,192],[244,196],[204,197],[186,207],[192,216],[180,214],[204,222],[216,212],[222,226],[186,230],[208,234],[238,232],[250,216],[178,226]].entries())if(detail||i%3===0){const o=spot(p,120000+X,75000+Z,0);k.tree(o.x,o.z,7+i*5%4);}
    // Bumi Kaler, a teak house on short posts.
    const o=spot(p,120213,75150.5,pi),g=k.frame(o.x,o.z,o.yaw);
    g(0xa9a79c,0,.35,0,22,.7,20);g(0xd9c39a,0,2.9,-1,18,4,15);g(wood,0,1.2,-1,18.3,.6,15.3);
    hipped(k,o.x,o.z,20,18,4.9,4.6,clay,{yaw:o.yaw,over:.9,eave:0x6b4630});
    for(let i=0;i<(detail?7:4);i++)g(wood,(i/(detail?6:3)-.5)*19,2.8,8.8,.35,4.2,.35);
    for(const [v,t] of [[6.5,0],[-8.5,pi]])row(k,wall(...at(o,0,v),o.yaw+t,18),5,1.3,1.6,2.7,{color:0x4c6b57,trim:wood});
  }

  return [
    {id:'jatigede',base:250,group:crb,name:'Bendungan Jatigede',alias:['Waduk Jatigede'],kind:'landmark',h:28,pad:20,minY:-120,draw:jatigede,view:{zoom:620,bearing:158,pitch:28,scaled:false}},
    {id:'alunSumedang',group:crb,name:'Alun-Alun Sumedang · Monumen Lingga',alias:['Masjid Agung Sumedang','Monumen Lingga'],kind:'culture',h:26,pad:3,parts:['masjidSmd'],draw:alunSmd,view:{zoom:150,bearing:58,pitch:34}},
    {id:'geusanUlun',group:crb,name:'Museum Prabu Geusan Ulun',alias:['Gedung Srimanganti'],kind:'culture',h:12.5,pad:2,parts:['bumiKaler','geusanTaman'],draw:geusan,view:{zoom:72,bearing:-122,pitch:24}}
  ];
}
