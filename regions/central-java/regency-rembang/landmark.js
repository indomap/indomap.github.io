import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, round, row, spot, steps, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    kartiniRembang:[499705.39,58131.07,-3.0469,36.3,72.1,12,[[3.9,36.1,3.9,30.1,13.2,30.3,13.7,6.5,6.5,6.3,6.4,3.1,9,3.2,9,4.9,15.5,5,15.5,1.1,17.7,1.1,18.2,-29,3.5,-29.4,3.4,-36.1,-6.5,-36.1,-6.4,-29.7,-18.2,-29.8,-17.8,2.5,-15.6,2.6,-15.6,4.3,-9.2,4.4,-9.3,2.7,-6.5,2.8,-6.5,5.8,-14,5.7,-14.6,30,-4.9,30.1,-4.8,35.9]]],
    rembangGerbang:[499698.5,58024,-3.0469,14,11,8,[[-7,5.5,7,5.5,7,-5.5,-7,-5.5]]],
    lasemJami:[510445.75,57139.88,1.3814,44,40,31,[[-21.5,21,21.5,21,21.5,-17,-21.5,-17]]],
    lasemLama:[510421.76,57135.44,1.3951,18.8,15.1,15,[[9.4,-7.6,-9.4,-7.6,-9.3,7.3,9.4,7.6]]],
    lawangOmbo:[510031.97,56807.83,-1.5974,34.1,33.5,9,[[17.1,16.8,17.1,6.4,8.4,6.4,8.4,-7.6,10.7,-7.5,10.7,-16.8,-4.2,-16.8,-4.2,-8.4,3.9,-8.4,3.9,4.4,-17.1,4.4,-17.1,16.8]]]
  };
}

export function rows({ group, pi, white, cream, dark, glass, clay, wood, gold, post, disc, octa, puff, egg, tier, mustaka, flag, person, kufic }){
  // Museum R.A. Kartini in Rembang, once the regent's house: white walls, round
  // columns and green shutters under broad tiled roofs.
  function rembang(k){
    const {box}=k,green=0x1f5550,roof=0x654336,col=(u,v,h=4.4)=>{k.shape(post,white,u,h/2,v,.8,h,.8);if(k.detail){box(white,u,.25,v,1.15,.5,1.15);box(white,u,h-.12,v,1.1,.24,1.1);}};
    const doors=(f,n)=>{row(k,f,n,.7,1.7,2.9,{color:green,trim:0xe8e6dc});if(k.detail)row(k,f,n*2,1,.2,2.2,{color:gold,out:.22,step:f.len/n/2});};
    box(0xb0705a,-.4,.3,18,27.4,.6,24);box(0xb0705a,0,.3,-14,36,.6,31);
    // Front: open pendopo with a small porch towards the square.
    for(let i=0;i<7;i++)col(-13.4+i*4.4,28.9);
    for(const s of [-1,1])for(let i=0;i<5;i++)col(-.3+s*13.3,9.2+i*4.2);
    box(white,-.4,2.4,13,20,4.2,12);
    doors(wall(-.4,19,0,20),5);for(const s of [-1,1])doors(wall(-.4+s*10,13,s*pi/2,11),3);
    tier(k,-.4,18,28.8,25.4,4.7,12,9,7.4,roof,green);tier(k,-.4,18,12.2,9.2,7.45,5,.4,10.8,roof,0xe9e4da);
    for(const s of [-1,1])for(const v of [31.5,35])col(-.4+s*3.9,v,4);
    hipped(k,-.4,32.6,8.6,7.4,4.1,2,roof,{yaw:0,over:.5,eave:green});
    // Link and main house.
    box(white,0,2.2,3.4,13,4.4,7);
    box(white,0,2.5,-14,29,5,24);
    for(const s of [-1,1]){for(let i=0;i<8;i++)col(s*17.2,-28+i*4.1);doors(wall(s*14.5,-14,s*pi/2,23),6);}
    for(let i=0;i<8;i++)col(-17.2+i*4.9,-28.6);
    doors(wall(0,-26,pi,28),7);
    tier(k,0,-14,37.6,32.4,4.8,18,13.4,8,roof,green);tier(k,0,-14,18.2,13.6,8.05,6.4,.4,12.3,roof,0xe9e4da);
    box(white,-1.5,2,-32.6,9,4,6.6);hipped(k,-1.5,-32.4,9,7,4,2,roof,{over:.5,eave:green});
    steps(k,wall(-.4,35.6,0,8),7,3,.6,-.2,.4);
    person(k,-3.2,.6,25,1.15,{});
  }

  // Its street gate: four square columns under a double roof.
  function drawMuseumGate(k){
    const {box}=k,green=0x1f5550,x=0,z=0,brown=0x69483c;
    for(const s of [-1,1]){
      box(white,x+s*4.4,2.1,z,3.9,4.2,7.6);
      for(const q of [0,pi])row(k,wall(x+s*4.4,z+(q?-3.8:3.8),q,3),1,1.3,1.3,1.4,{color:0x3b5560,trim:0xffffff});
      for(const b of [-1,1])for(const u of [2.6,6.2])box(white,x+s*u,2.1,z+b*4.8,.7,4.2,.7);
      box(green,x+s*2.3,1.7,z,.2,3.2,6.6);
    }
    box(white,x,3.75,z,5,.9,7.6);box(green,x,3.2,z+3.7,5,.24,.3);
    tier(k,x,z,14.6,11.6,4.4,7.6,5.6,5.7,brown,0xc9cfd2);tier(k,x,z,8.6,6.4,6,2.8,.3,7.9,brown,0xc9cfd2);
    box(white,x,3.65,z+4.9,4.6,.75,.4);sign(k,wall(x,z+5.1,0,5),'MUSEUM R A KARTINI',3.66,.42,'#5f5a52',.05);
    flag(k,x-8,z+3,11);
  }

  // Great mosque of Lasem: terracotta front, gallery under broad red roofs in three
  // tiers, two onion-topped minarets; the old green-tiled mosque stands behind.
  function lasem(k,p){
    const {box}=k,terra=0xb45f45,roof=0x8c3c33,band=(y,h,c,o=0)=>box(c,0,y,0,38+o,h,34+o);
    // Roof ends that curl up at the corners.
    const curl=(x,z,w,d,y,s,c)=>{if(k.detail)for(const a of [-1,1])for(const b of [-1,1])k.beam(c,[x+a*w/2,y,z+b*d/2],[x+a*(w/2+.2*s),y+.75*s,z+b*(d/2+.2*s)],.14*s);};
    box(terra,0,3.4,-2,37,6.8,28);band(7,.7,white,.4);band(9,3.4,terra);band(11,.7,white,.5);
    for(let i=0;i<4;i++){
      const yaw=i*pi/2,l=i%2?34:38,o=i%2?19:17,f=k.frame(0,0,yaw);
      for(let j=0;j<9;j++)f(white,(j/8-.5)*(l-1),3.4,o-.4,.7,6.7,.7);
      row(k,wall(Math.sin(yaw)*(i%2?18.5:i?16:12),Math.cos(yaw)*(i%2?18.5:i?16:12),yaw,l-4),7,.5,2.6,4.6,{color:0x2f4a4a,trim:white});
      f(clay,0,12.1,o-.2,l,1.3,.16);if(k.detail)for(let j=0;j<=20;j++)f(terra,(j/20-.5)*l,12.1,o-.1,.3,1.5,.34);
    }
    // Inscription: relief cells in white.
    const u=.47;
    box(terra,0,9.05,17.1,29,3.7,.5);
    for(const [a,b,w,h] of kufic)box(white,(a+w/2-28)*u,10.68-(b+h/2)*u,17.38,w*u,h*u,.2);
    // Gallery and roofs around the middle of the block.
    box(0x4d3f3a,0,12.9,0,25,3.4,25);
    for(let i=0;i<4;i++){const f=k.frame(0,0,i*pi/2);for(let j=0;j<8;j++)f(white,(j/7-.5)*28,12.9,14,.5,3.3,.5);row(k,wall(Math.sin(i*pi/2)*12.5,Math.cos(i*pi/2)*12.5,i*pi/2,24),7,11.6,2.4,2.6,{color:glass,trim:0x7a5140});}
    tier(k,0,0,31,31,14.6,22,22,16.9,roof,0x7c3a2e);curl(0,0,31,31,14.6,1.3,0x7c3a2e);
    box(0x5b3a30,0,17,0,21,1,21);
    tier(k,0,0,24,24,17.4,7.4,7.4,22,roof,0x7c3a2e);curl(0,0,24,24,17.4,1.2,0x7c3a2e);
    box(0x5b3a30,0,22.5,0,7,1.2,7);
    tier(k,0,0,9.8,9.8,23,3.4,3.4,26,roof,0x7c3a2e);tier(k,0,0,3.4,3.4,26,1,1,28.7,roof,0x7c3a2e);curl(0,0,9.8,9.8,23,1.1,0x7c3a2e);
    mustaka(k,0,28.5,0,1.5,3,0xb8733c);
    for(const s of [-1,1]){
      const x=s*18.8,z=18.2,ring=(c,y0,y1,w)=>k.shape(octa,c,x,(y0+y1)/2,z,w,y1-y0,w);
      ring(white,0,14,3);for(const y of [7,11.2])ring(terra,y,y+.4,3.3);
      for(let i=0;i<8;i++){const a=i*pi/4;row(k,wall(x+Math.sin(a)*1.4,z+Math.cos(a)*1.4,a,1),1,8.2,.65,2.5,{geo:round,color:0x5d5a34,trim:gold});}
      ring(gold,14,14.4,3.4);ring(terra,14.4,14.9,3.6);ring(white,14.9,17,3.3);ring(gold,17,17.4,4.2);ring(terra,15.8,16,3.7);
      if(k.detail)for(let i=0;i<8;i++){const a=i*pi/4;k.shape(disc,dark,x+Math.sin(a)*1.56,16.5,z+Math.cos(a)*1.56,.6,.6,.12,a);k.box(dark,x+Math.sin(a)*1.55,15.35,z+Math.cos(a)*1.55,.45,.45,.45);}
      k.shape(octa,gold,x,17.6,z,4.8,.3,4.8);k.shape(egg,white,x,17.7,z,3.7,3.7,3.7);
      mustaka(k,x,21.2,z,.6,1.7,0x6d6a4a);
      // Gate posts on the forecourt.
      const q=s*3.6;box(terra,q,1.6,20.2,1.5,3.2,1.5);box(white,q,3.5,20.2,1.7,.7,1.7);box(dark,q,3.95,20.2,1.9,.16,1.9);k.shape(egg,white,q,4,20.2,1.3,1.3,1.3);
      row(k,wall(q,20.95,0,1),1,.6,.55,1.9,{geo:round,color:white});
    }
    // Old mosque and the small green dome between the two.
    const o=spot(p,510421.76,57135.44),green=0x3f7a42;
    box(white,o.x,2.4,o.z,18,4.8,15);row(k,wall(o.x,o.z-7.5,pi,18),5,1,1.7,2.8,{color:wood,trim:white});
    for(const s of [-1,1])row(k,wall(o.x+s*9,o.z,s*pi/2,15),4,1,1.7,2.8,{color:wood,trim:white});
    tier(k,o.x,o.z,20,16.6,4.9,9,8.2,8.4,green,0x7a3a30);box(wood,o.x,8.9,o.z,8.2,1.1,7.4);
    tier(k,o.x,o.z,10.8,9.8,9.4,3.2,3,13,green,0x7a3a30);tier(k,o.x,o.z,3.2,3,13,.6,.6,15,green,0x7a3a30);curl(o.x,o.z,10.8,9.8,9.4,1.1,0x7a3a30);
    mustaka(k,o.x,14.8,o.z,1,2.1,0x8a3a30);
  }

  // Chinese roof on a gabled wall: the ridge curls up in two swallow tails.
  function swallow(k,x,z,len,span,y,rise,color,{lift=1.1,ridge=0xe8d5cc}={}){
    const n=k.detail?14:6,up=t=>lift*Math.abs(t)**3.2,q=(t,s,h)=>[x+t*len/2,h,z+s];
    for(let i=0;i<n;i++){
      const a=2*i/n-1,b=a+2/n;
      for(const s of [-1,1]){
        const e=s*span/2,eave=t=>y+up(t)*.35,mid=t=>y+rise*.42+up(t)*.55,top=t=>y+rise+up(t)*.8;
        facet(k,color,[q(a,e,eave(a)),q(b,e,eave(b)),q(b,e*.5,mid(b)),q(a,e*.5,mid(a))]);
        facet(k,color,[q(a,e*.5,mid(a)),q(b,e*.5,mid(b)),q(b,0,top(b)),q(a,0,top(a))]);
        facet(k,wood,[q(a,e,eave(a)-.12),q(b,e,eave(b)-.12),q(b,0,top(b)-.3),q(a,0,top(a)-.3)],[0,-1,0]);
      }
      const h=t=>y+rise+up(t)*1.25;
      facet(k,ridge,[q(a,.28,h(a)-.35),q(b,.28,h(b)-.35),q(b,.28,h(b)+.45),q(a,.28,h(a)+.45)],[0,0,1]);
      facet(k,ridge,[q(a,-.28,h(a)-.35),q(b,-.28,h(b)-.35),q(b,-.28,h(b)+.45),q(a,-.28,h(a)+.45)],[0,0,-1]);
      facet(k,0xb98a80,[q(a,-.28,h(a)+.45),q(b,-.28,h(b)+.45),q(b,.28,h(b)+.45),q(a,.28,h(a)+.45)]);
    }
    // Gable walls and the white bands that close the tiles.
    for(const s of [-1,1]){
      const g=.96,p=(v,h)=>[x+s*g*len/2,h,z+v],e=span*.42,o=lift*.3;
      facet(k,white,[p(-e,y-.1),p(e,y-.1),p(e,y+rise*.12+o),p(span/4,y+rise*.42+o),p(0,y+rise+o*2),p(-span/4,y+rise*.42+o),p(-e,y+rise*.12+o)],[s,0,0]);
      for(const b of [-1,1])for(const [v,h,w,j] of [[span/2,y+lift*.35,span/4,y+rise*.42+lift*.55],[span/4,y+rise*.42+lift*.55,0,y+rise+lift*.8]])
        k.beam(ridge,[x+s*len/2,h+.12,z+b*v],[x+s*len/2,j+.12,z+b*w],.2);
    }
  }

  // Lawang Ombo, a merchant's house of the opium trade: a long front house with a
  // veranda, and a house of two storeys with a balcony behind the court.
  function ombo(k){
    const {box}=k,plum=0x5a3a3c,roof=0x7a4032,grille=(f,n,y=1.6)=>{row(k,f,n,y,1.4,2,{color:dark,trim:0xd8c9a8});if(k.detail)row(k,f,n*5,y+.1,.09,1.8,{color:0xd9b877,out:.3,step:.26});};
    // Front house, higher part and low wing with open posts.
    box(plum,-1,.25,10.6,31.6,.5,12);box(plum,12.4,.25,11.6,8.8,.5,10);
    box(white,1,2.7,10.4,17.6,5,9.6);
    swallow(k,1,10.4,19.4,12,5.1,3.2,roof);
    for(const u of [-4.4,1,6.4])grille(wall(u,15.2,0,1.4),1);
    row(k,wall(1,5.6,pi,17),1,.5,2,3.2,{color:dark,trim:wood});for(const u of [-5,7])grille(wall(u,5.6,pi,1.4),1);
    box(white,-12.4,2.1,9,8.6,3.8,7);
    row(k,wall(-12.4,12.5,0,8.6),3,.5,1.4,2.7,{color:dark,trim:wood});
    swallow(k,-12.4,10.4,9.2,12,3.9,2.7,roof,{lift:.9});
    for(let i=0;i<4;i++){box(0xc8a06a,-16+i*2.5,2.1,15.4,.24,3.6,.24);if(k.detail&&i<3){k.shape(post,0xb0643c,-14.8+i*2.5,.8,15.9,.6,.6,.6);k.shape(puff,0x4d7a35,-14.8+i*2.5,1.5,15.9,1,1,1);}}
    box(white,12.6,2,11.4,8,3.6,8.4);swallow(k,12.6,11.4,8.8,10,3.8,2.5,roof,{lift:.8});
    for(const u of [10.8,14.4])grille(wall(u,15.6,0,1.4),1,1.2);
    // Court and the rear house of two storeys.
    box(0xa9735a,6.1,.1,-2,4.3,.2,12.6);
    const x=3.2,z=-12.9;
    box(plum,x,.4,z+.8,14.8,.8,9.2);steps(k,wall(x,z+5.3,0,9),8,3,.8,-.1,.3);
    box(cream,x,4.35,z-.3,14,7.3,6.6);
    row(k,wall(x,z+3,0,4),1,.8,2.2,3.3,{color:dark,trim:wood});for(const s of [-1,1])grille(wall(x+s*4.4,z+3,0,1.4),1);
    for(const u of [-6.6,-3,3,6.6])box(plum,x+u,2.45,z+4.9,.5,3.3,.5);
    // Tiled skirt over the porch, balcony with white balusters.
    facet(k,0xb0735c,[[x-7.6,4.3,z+5.5],[x+7.6,4.3,z+5.5],[x+7.6,5.4,z+3.6],[x-7.6,5.4,z+3.6]]);
    box(wood,x,4.2,z+5.3,15,.24,.3);box(cream,x,5.4,z+3.4,14.6,.3,1);
    box(white,x,6.55,z+3.7,14.6,.16,.3);box(white,x,5.7,z+3.7,14.6,.16,.3);
    for(let i=0;i<=(k.detail?32:8);i++)k.shape(k.detail?egg:post,white,x-7.1+i*14.2/(k.detail?32:8),k.detail?5.75:6.1,z+3.7,.24,.76,.24);
    row(k,wall(x,z+3,0,14),3,5.8,1.6,2,{color:dark,trim:wood});
    for(const u of [-7,-2.4,2.4,7])box(white,x+u,6.85,z+3.7,.28,2.3,.28);
    row(k,wall(x,z-3.6,pi,14),4,1.6,1.3,1.8,{color:dark,trim:wood});row(k,wall(x,z-3.6,pi,14),4,5.8,1.3,1.8,{color:dark,trim:wood});
    swallow(k,x,z+.2,16,9.4,7.9,2.1,roof,{lift:1});
  }

  return [
    {group,id:'kartiniRembang',name:'Museum R.A. Kartini Rembang',alias:['Museum R.A. Kartini'],kind:'culture',h:13,pad:3,draw:rembang,view:{zoom:78,bearing:208,pitch:22}},
    {group,id:'rembangGerbang',name:'Gerbang Museum R.A. Kartini Rembang',kind:'culture',h:11.5,pad:2,draw:drawMuseumGate,view:{zoom:23,bearing:175,pitch:30}},
    {group,id:'lasemJami',name:"Masjid Jami' Lasem",alias:["Masjid Jami' Baiturrahman Lasem"],kind:'culture',h:32,parts:['lasemLama'],pad:3,draw:lasem,view:{zoom:80,bearing:58,pitch:17}},
    {group,id:'lawangOmbo',name:'Lawang Ombo Lasem',alias:['Rumah Candu Lasem'],kind:'culture',h:12,pad:2,draw:ombo,view:{zoom:46,bearing:-60,pitch:24}}
  ];
}
