import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, round, row, spot, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    menaraKudus:[442420,68864,1.3968,42,57,19,[[-20.5,26.5,-20.5,10,-12,-6,-12,-30.5,11,-30.5,11,24.5,-4,24.5,-4,26.5]]],
    menaraUtara:[442403.27,68840.14,2.9829,16,12.8,9,[[8,6.4,8,-6.4,-8,-6.4,-8,6.4]]],
    menaraSelatan:[442396.84,68880.53,-.174,17.5,14.5,9,[[-8.7,-7.2,-8.8,5.2,-6.6,5.2,-6.6,7.3,-.4,7.3,-.4,2.2,8.7,2.2,8.8,-7.3]]],
    kretekKudus:[442975.37,71314.87,1.1925,41,41,15,[[-6,20.5,6,20.5,6,16.5,16.5,16.5,16.5,6,20.5,6,20.5,-6,16.5,-6,16.5,-16.5,6,-16.5,6,-20.5,-6,-20.5,-6,-16.5,-16.5,-16.5,-16.5,-6,-20.5,-6,-20.5,6,-16.5,6,-16.5,16.5,-6,16.5]]],
    kretekPatung:[442999,71324.3,1.1925,15,11,7,[[-7.5,5.5,7.5,5.5,7.5,-5.5,-7.5,-5.5]]]
  };
}

export function rows({ group, pi, white, cream, stone, dark, glass, tile, maroon, shingle, brick, clay, pale, bronze, wood, silver, gold, post, disc, half, octa, onion, lancet, tier, mustaka, flag, hall, person, courses }){
  // Menara Kudus and the Al-Aqsha mosque: a brick temple tower with a tiled
  // pavilion, the domed porch and the old roofs in three tiers behind.
  function kudus(k,p){
    const {box}=k,x=-13.4,z=19.2;
    hall(k,p,'menaraUtara',4.6,3.6,{color:tile});hall(k,p,'menaraSelatan',4.4,3.4,{color:tile});
    // Old prayer hall and its front hall.
    box(white,-1.2,2.6,-18.2,20,5.2,22.6);
    tier(k,-1.2,-18.2,22.4,24.2,5.2,10,11,9.4,maroon,cream);
    box(wood,-1.2,9.8,-18.2,9.2,1.2,10);
    tier(k,-1.2,-18.2,11.4,12.2,10.3,5,5.4,13,maroon,cream);
    box(wood,-1.2,13.3,-18.2,4.4,1,4.8);
    tier(k,-1.2,-18.2,6.4,6.8,13.7,.4,.4,17,maroon,cream);
    mustaka(k,-1.2,16.8,-18.2,.9,1.9);
    for(const s of [-1,1])row(k,wall(-1.2+s*10,-18.2,s*pi/2,22),5,1.2,1.6,2.6,{color:glass,trim:wood});
    box(white,.2,2.4,-1.3,21,4.8,10.6);
    hipped(k,.2,-1.3,21,10.6,4.8,4,maroon,{over:.35});
    row(k,wall(-10.3,-1.3,-pi/2,10),3,1,1.8,2.6,{color:glass,trim:wood});
    // Domed porch.
    const u=2.6,v=11.4;
    box(white,u,5.2,v,16.6,8,14.6);box(stone,u,.4,v,16.8,.8,14.8);
    box(white,u+1,5.4,19.4,8.4,8.6,3);
    box(dark,u+1,2.6,20.96,5,4,.2);
    const crest=(cx,cz,w,d,y)=>{
      box(0x4a2a26,cx,y,cz,w+.4,1,d+.4);
      if(k.detail)for(let i=0;i<4;i++){const l=i%2?d:w,o=(i%2?w:d)/2+.2,f=k.frame(cx,cz,i*pi/2),n=Math.round(l/.85);for(let j=0;j<n;j++)f(0x33201f,((j+.5)/n-.5)*l,y+.65,o,.42,.4,.34);}
    };
    crest(u,v,16.6,14.6,9.4);crest(u+1,19.4,8.4,3,10);
    for(const s of [-1,1]){
      row(k,wall(u+s*8.3,v,s*pi/2,14),4,5.1,2.1,2.3,{geo:lancet,color:glass,trim:0xffffff});
      row(k,wall(u+s*8.3,v,s*pi/2,14),4,1,1.8,3,{color:dark});
      row(k,wall(u+s*6.3+.2,18.7,0,3.6),1,5.1,2.1,2.3,{geo:lancet,color:glass,trim:0xffffff});
      for(let i=0;i<2;i++)k.shape(post,0xe9e4c8,u+s*(5.4+i*2.2),2.4,19.6,.6,4,.6);
      // Slender turrets with grey bands.
      const m=u+1+s*4.3,n=21.6;
      k.shape(post,white,m,6.4,n,1.5,12.8,1.5);
      if(k.detail)for(let i=0;i<4;i++)k.shape(post,0x8d8672,m,1.6+i*1.5,n,1.62,.8,1.62);
      for(const y of [7.5,12.9])k.shape(post,0x4a2a26,m,y,n,2,.5,2);
      k.shape(octa,cream,m,13.6,n,1.2,1.1,1.2);k.shape(post,0x4a2a26,m,14.25,n,1.7,.25,1.7);
      k.shape(onion,silver,m,14.3,n,1.8,1.7,1.8);k.box(silver,m,16.2,n,.1,.9,.1);
    }
    row(k,wall(u+1,20.9,0,6),1,4.9,4.6,2.4,{geo:lancet,color:glass,trim:0xffffff});
    box(dark,u+1,8.3,21,6.4,1.9,.3);
    sign(k,wall(u+1,21.2,0,6),'المسجد الأقصى',8.65,.82,'#ffffff',.06);
    sign(k,wall(u+1,21.2,0,6),'منارة قدس',7.75,.6,'#ffffff',.06);
    k.shape(post,white,u,10.3,10.8,11,1.2,11);
    k.shape(half,silver,u,10.8,10.8,10.6,14,10.6);
    if(k.detail)for(let i=0;i<18;i++)for(let j=0;j<6;j++){
      const a=i*pi/9,q=t=>[u+Math.sin(a)*5.34*Math.cos(t),10.8+7.05*Math.sin(t),10.8+Math.cos(a)*5.34*Math.cos(t)];
      k.beam(0x87919a,q(j*pi/12),q((j+1)*pi/12),.06);
    }
    mustaka(k,u,17.7,10.8,1,2.2,silver);
    // Walled court under the tower.
    box(brick,x,2.2,z,13.4,4.4,13.8);box(clay,x,.5,z,13.8,1,14.2);
    for(let i=0;i<3;i++)box(i%2?brick:clay,x,3.7+i*.34,z,13.6+i*.3,.3,14+i*.3);
    for(let i=0;i<4;i++){
      const f=k.frame(x,z,i*pi/2),o=(i%2?6.7:6.9)+.05;
      if(k.detail)for(let j=-1;j<=1;j++){f(clay,j*4,2.2,o,3.2,1.9,.16);f(pale,j*4,2.2,o+.06,2.7,1.4,.16);}
    }
    courses.forEach(([a,b,w],i)=>{box(i%2?clay:brick,x,(a+b)/2,z,w,b-a,w);});
    for(let i=0;i<4;i++){
      const yaw=i*pi/2,f=k.frame(x,z,yaw),dish=(c,u,y,o,s)=>k.shape(disc,c,x+Math.cos(yaw)*u+Math.sin(yaw)*o,y,z-Math.sin(yaw)*u+Math.cos(yaw)*o,s,s,.14,yaw);
      if(k.detail){
        for(let j=-1;j<=2;j++)f(pale,(j-.5)*2,6.45,4.6,1.4,.9,.16);
        for(let j=-4;j<=4;j++){dish(0xdfe6ea,j*.92,9,4.52,.56);dish(0x3f6a9a,j*.92,9,4.57,.28);}
        dish(0xdfe6ea,0,6.45,4.72,.56);
        for(const s of [-1,1])f(pale,s*2.1,12.2,3.26,1.3,1.2,.16);
      }
      // Niche on the shaft and the block that carries the clock.
      f(clay,0,12.4,3.3,1.5,2.4,.4);f(dark,0,12.3,3.46,.7,1.5,.16);if(k.detail)dish(0xdfe6ea,0,12.4,3.56,.4);
      f(clay,0,14.1,3.5,1.9,.5,.8);f(pale,0,15.3,3.9,2.6,1.4,.9);
      f(wood,0,17.2,4,1.9,2,.3);if(k.detail)dish(0x3a2a22,0,17.2,4.2,1.7);dish(0xf4f2e8,0,17.2,4.26,1.45);
      f(dark,0,17.45,4.36,.08,.5,.05);f(dark,.17,17.1,4.36,.36,.08,.05);
      for(const s of [-1,1]){f(wood,s*3.9,17.2,3.9,.3,2,.3);f(wood,s*2,17.2,3.9,.22,2,.22);}
      f(wood,0,16.6,4,7.8,.12,.12);
    }
    box(wood,x,17.1,z,2.4,2,2.4);
    tier(k,x,z,10.8,10.8,18.2,6.2,6.2,19.7,shingle);
    tier(k,x,z,6.6,6.6,20,.5,.5,22.3,shingle);
    if(k.detail)for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])for(let i=1;i<6;i++)box(brick,x+a*(5.4-i*.44),18.45+i*.27,z+b*(5.4-i*.44),.2,.5,.2);
    mustaka(k,x,22.1,z,1,1.6);box(gold,x,23.5,z,1.3,.14,.14);
    // Brick gates to the street: one with a roof, one split.
    const pier=(a,b,s,h)=>{for(let i=0;i<5;i++)box(i%2?clay:brick,a+s*i*.16,h*(i+.5)/5,b,1.9-i*.32,h/5+.02,1.9-i*.26);};
    box(brick,-4.8,2.3,22,.9,4.6,1.6);box(brick,-1.9,2.3,22,.9,4.6,1.6);
    box(brick,-3.35,4,22,3.8,1.4,1.6);row(k,wall(-3.35,22.8,0,2),1,.05,1.9,3.1,{geo:round,color:dark});
    for(let i=0;i<3;i++)box(i%2?clay:brick,-3.35,4.9+i*.42,22,3.4-i*.8,.42,1.7-i*.2);
    for(const s of [-1,1])pier(3.6+s*2.4,23.4,s,4.4);
    box(clay,-.4,.7,23.3,2.6,1.4,.6);box(clay,8.7,.7,23.3,3.2,1.4,.6);
  }

  // Museum Kretek: a red joglo roof with a porch on each side, and the bronze
  // group of cigarette makers on the lawn.
  function kretek(k,p){
    const {box}=k,roof=0xb23a3c;
    box(stone,0,.2,0,30,.4,30);box(white,0,1.9,0,24,3.4,24);
    for(let i=0;i<4;i++){
      const f=k.frame(0,0,i*pi/2);
      row(k,wall(Math.sin(i*pi/2)*12,Math.cos(i*pi/2)*12,i*pi/2,23),7,.5,2.3,2.7,{color:i?0xe4ddcb:0xefeae0,trim:0x6d6a64});
      for(let j=0;j<8;j++)f(0x6a6660,-14+j*4,1.9,14.3,.4,3.3,.4);
      // Porch.
      for(const s of [-1,1])f(0x6a6660,s*4.6,1.9,19.4,.4,3.3,.4);
      const q=(u,y,v)=>{const a=i*pi/2;return [u*Math.cos(a)+v*Math.sin(a),y,v*Math.cos(a)-u*Math.sin(a)];};
      facet(k,roof,[q(-5.6,3.5,20.3),q(5.6,3.5,20.3),q(0,5.7,14.8)]);
      for(const s of [-1,1])facet(k,roof,[q(s*5.6,3.5,20.3),q(s*5.6,3.5,15.6),q(0,5.7,11)  ,q(0,5.7,14.8)]);
      f(0x4c3a34,0,3.36,18,11,.26,4.6);
    }
    box(dark,0,1.9,12.2,5,3.2,.3);
    tier(k,0,0,32.6,32.6,3.6,10.4,10.4,9.6,roof,0x6b2a2c);
    box(0x4c3a34,0,10,0,9.4,1.5,9.4);
    tier(k,0,0,13.8,13.8,10.6,1.6,1.6,14.9,roof,0x6b2a2c);
    // Statue: a slab on legs, five figures around a barrel, the name in front.
    const s=spot(p,442999,71324.3),x=s.x,z=s.z,step=(w,d,y,h,c)=>box(c,x,y+h/2,z,w,h,d);
    step(6.4,5.2,0,.3,stone);
    for(const a of [-1,1])for(const b of [-1,1])box(0x57534f,x+a*1.9,1.3,z+b*1.4,.9,2.2,.9);
    step(6,4.4,2.4,.5,0x57534f);step(3.6,2.6,2.9,.4,bronze);
    k.shape(post,bronze,x,3.8,z,1.4,1.1,1.4);
    person(k,x,4.3,z,1.6,{hat:1,arms:[[-.5,.95,.15],[.5,1.05,.2]]});
    person(k,x-1.2,3.2,z+.7,1.4,{sit:1,yaw:.5});person(k,x+1.2,3.2,z+.7,1.4,{sit:1,yaw:-.5});
    person(k,x-2,2.9,z-.5,1.35,{yaw:.7});person(k,x+2,2.9,z-.5,1.35,{yaw:-.7});
    k.shape(post,0x5d4a38,x+.2,3.3,z+1.5,1,.6,.8);
    box(0x2b2a2a,x,.95,z+4.2,5,1.5,.4);
    sign(k,wall(x,z+4.4,0,5),'MUSEUM KRETEK',1.32,.48,'#d58a5a',.05);sign(k,wall(x,z+4.4,0,5),'KUDUS',.78,.48,'#d58a5a',.05);
    for(const a of [-1,1])for(let i=0;i<3;i++)box(0x4d7a35,x+a*(5-i*.15),.3+i*.45,z+3.6-i*1.1,3.6-i*.5,.62+i*.35,.8);
    flag(k,x,z-4.6,8);
  }

  return [
    {group,id:'menaraKudus',name:'Menara Kudus',alias:['Masjid Al-Aqsha Kudus','Masjid Menara Kudus','Masjid Al-Aqsa'],kind:'culture',h:24.5,parts:['menaraUtara','menaraSelatan'],pad:3,draw:kudus,view:{zoom:66,bearing:52,pitch:19}},
    {group,id:'kretekKudus',name:'Museum Kretek Kudus',alias:['Museum Kretek'],kind:'culture',h:15.5,parts:['kretekPatung'],pad:3,draw:kretek,view:{zoom:62,bearing:52,pitch:20}}
  ];
}
