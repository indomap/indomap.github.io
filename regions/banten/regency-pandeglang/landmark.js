import { mass } from '../../../src/models/state-companies/kit.js';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, round, row, steps, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    masjidPandeglang:[-80879,14112,1.1605,48.4,41,31,[[-24.2,-17.4,23.4,-18.4,23.4,20.5,-24.2,20.5]]],
    alunPandeglang:[-80620,14210,-0.3016,192,198,17,[[-74,-84,8,-73,90,-58,96,-47,85.5,35,76,97,42,99,-60,87,-66,52,-73.6,30,-73.6,-32]]]
  };
}

export function rows({ white, stone, ink, orange, gold, steel, pi, octagon, dome, tip, palm, rough, orb, drumA, ivoryP, dial, group }){
  // Ar-Rahman: twin square minarets behind a long arcade, green drums on top.
  function masjidAgung(k){
    const {box}=k,disc=k.detail?drumA:octagon,ivory=0xf6efdf,sand=0xe2cda6,rust=0x7c3a2c,teal=0x1f5a57,green=0x1f8a6d;
    const crown=(x,z,w,d,y)=>{box(rust,x,y,z,w+.7,.35,d+.7);box(sand,x,y-.35,z,w+.35,.4,d+.35);};
    box(stone,0,.3,0,47,.6,35);
    // Side wings and the long front arcade below flat roofs.
    for(const s of [-1,1]){box(sand,s*17.3,2.9,-3,12,5,28);box(0xb7b2a5,s*17.3,5.45,-3,12.2,.2,28.2);crown(s*17.3,-3,12,28,5.3);row(k,wall(s*23.3,-3,s*pi/2,27),6,1.6,2.6,2.6,{geo:round,color:teal,trim:ivory});}
    box(sand,0,2.7,14,46.6,4.4,5.6);box(0xb7b2a5,0,5.12,14,46.6,.15,5.6);crown(0,14,46.6,5.6,5);
    row(k,wall(-14.2,16.8,0,17),4,1.3,2.8,2.6,{geo:round,color:teal,trim:ivory,step:4.3});row(k,wall(14.2,16.8,0,17),4,1.3,2.8,2.6,{geo:round,color:teal,trim:ivory,step:4.3});
    for(let i=0;i<9;i++)for(const s of [-1,1])if(i<4)box(teal,s*(5.7+i*4.3+(i>3?1:0)),2.7,16.85,.22,2.4,.12);
    for(const s of [-1,1])for(let i=0;i<(k.detail?30:0);i++)box(ivory,s*(5.2+i*.6),1,17.6,.14,.7,.14);
    for(const s of [-1,1])box(ivory,s*14,1.4,17.6,18.2,.14,.26);
    box(sand,-21.4,3.6,15.2,4.6,6.6,4.8);crown(-21.4,15.2,4.6,4.8,7.1);box(teal,-21.4,3.6,17.66,2,3.6,.12);
    // Hall of two tiers with the golden dome.
    box(sand,0,5.6,-1.5,24,10.4,23);crown(0,-1.5,24,23,10.8);box(ivory,0,12.1,1,17,2.4,16);crown(0,1,17,16,13.4);
    for(const s of [-1,1]){row(k,wall(s*6.7,10,0,5),1,5.9,3.6,3,{geo:round,color:teal,trim:ivory});box(teal,s*6.6,9.8,10.05,4.4,.9,.14);row(k,wall(s*12,-1.5,s*pi/2,22),5,6,2.2,3,{geo:round,color:teal,trim:ivory});}
    row(k,wall(0,-13,pi,22),5,6,2.2,3,{geo:round,color:teal,trim:ivory});
    k.shape(disc,ivory,-.3,14,2.6,11.8,1,11.8);k.shape(dome,0xc79a2e,-.3,14.4,2.6,11.4,10.4,11.4);
    if(k.detail)for(let i=0;i<8;i++)for(let j=0;j<4;j++){const q=a=>[-.3+5.76*Math.cos(a)*Math.cos(i*pi/4),14.4+5.26*Math.sin(a),2.6+5.76*Math.cos(a)*Math.sin(i*pi/4)];k.beam(0xa87c22,q(j*pi/8),q((j+1)*pi/8),.06);}
    k.beam(gold,[-.3,19.5,2.6],[-.3,21.6,2.6],.09);k.shape(orb,gold,-.3,20.6,2.6,.6,.6,.6);
    // Portal: stepped frames around a lattice and a pointed door.
    box(sand,0,5.6,17.1,8,10.4,3.6);crown(0,17.1,8,3.6,10.9);
    for(const [w,h,o,c] of [[5.6,8,.06,ivory],[4.9,7.6,.14,rust],[4.6,7.4,.22,ivory],[3.7,6.9,.3,teal]])box(c,0,.6+h/2,18.9+o,w,h,.14);
    if(k.detail)for(let i=-3;i<=3;i++)box(green,i*.5,6,19.32,.08,2.8,.05);
    for(let i=0;i<4;i++)box(green,0,4.9+i*.7,19.32,3.4,.08,.05);
    k.shape(round,ivory,0,.6,19.3,3.3,4.3,.16);k.shape(round,0x2b2320,0,.6,19.42,2.7,3.9,.12);
    for(const s of [-1,1])box(ink,s*3.3,4,19,.4,1,.4);
    steps(k,wall(0,18.9,0,6),6,4,.7,0,.4);
    sign(k,wall(0,18.9,0,8),'MASJID AGUNG AR-RAHMAN',9.85,.5,'#6b3022',.06);sign(k,wall(0,18.9,0,8),'KABUPATEN PANDEGLANG',9.2,.4,'#6b3022',.06);
    for(const s of [-1,1]){
      const x=s*9.6,z=11.6,tier=(w,y,h)=>box(ivory,x,y+h/2,z,w,h,w);
      tier(5.8,.6,16.8);crown(x,z,5.8,5.8,17.4);tier(5.1,17.4,7.6);crown(x,z,5.1,5.1,25);tier(3.6,25,2.4);crown(x,z,3.6,3.6,27.4);
      k.shape(disc,green,x,28.3,z,3.7,1.5,3.7);k.shape(dome,green,x,29,z,3.7,1.9,3.7);
      for(let i=0;i<(k.detail?4:2);i++){
        const f=k.frame(x,z,i*pi/2),at2=(y,w,h,c,o,u=0)=>f(c,u,y,o,w,h,.12);
        at2(13.2,1.5,3.4,teal,2.94);if(k.detail)for(let j=-2;j<=2;j++)at2(9.4,.2,3.6,sand,2.94,j*.36);else at2(9.4,1.8,3.6,sand,2.94);
        f(ivory,0,21,2.6,1.9,6,.18);k.shape(round,teal,x+Math.sin(i*pi/2)*2.74,20.4,z+Math.cos(i*pi/2)*2.74,1.2,2.4,.12,i*pi/2);
        at2(19.1,1.2,1.7,sand,2.74);for(let j=-1;j<=1;j+=k.detail?1:3)at2(23.6,.22,1.4,teal,2.72,j*.6);
        k.shape(round,teal,x+Math.sin(i*pi/2)*1.84,25.7,z+Math.cos(i*pi/2)*1.84,.9,.9,.1,i*pi/2);
      }
    }
    box(0x7d2f28,-13.6,.7,19.6,16.5,.6,1);box(0x7d2f28,13.6,.7,19.6,16.5,.6,1);for(const s of [-1,1]){box(0x4c7a3a,s*13.6,1.3,19.6,16.3,.7,.8);for(const u of [6.4,14.5])palm(k,s*u,19.6,4.6);}
  }

  // Pandeglang's square from the satellite: a football field between two gardens,
  // the long pavilion in the west, sports courts and plazas in the east.
  function alunPandeglang(k,p){
    const {box,shape}=k,disc=k.detail?drumA:octagon,body=k.detail?orb:rough,lawn=0x6f9743,pave=0xd9cbb2,brick=0xb5653f,wood=0x5f4632;
    const flat=(c,u,v,w,d,y=.5,yaw=0)=>k.frame(u,v,yaw)(c,0,y/2,0,w,y,d);
    mass(k,p.path,0,.3,{style:'plain',wall:stone,roof:lawn,parapet:0});
    flat(0x9a7d54,-13,4.3,60,49,.42);flat(0x86a24d,-13,4.3,44,33,.56);
    for(const [u,v,w,d] of [[-13,-19.6,58,.3],[-13,28.2,58,.3],[-42,4.3,.3,47.8],[16,4.3,.3,47.8],[-13,4.3,.3,47.8]])flat(0xf1eee2,u,v,w,d,.7);
    shape(disc,0xf1eee2,-13,.32,4.3,12,.62,12);shape(disc,0x86a24d,-13,.35,4.3,11.4,.66,11.4);
    for(const s of [-1,1]){const u=-13+s*28.6;for(const t of [-1,1])box(0xffffff,u,1.7,4.3+t*3.6,.16,2.5,.16);box(0xffffff,u,2.95,4.3,.16,.16,7.3);}
    flat(0xb4553b,-39.4,3,3,46,.78);flat(0x3f7f45,-50,3,7.6,52,.5);flat(0xa7b0b5,-59.6,-1,4,100,.55);
    // Clipped hedges, round gardens and their paths.
    for(const [v,a,b] of [[-23.6,-52,19],[37.2,-46,28]])for(let u=a;u<b;u+=8.2)if(Math.abs(u+4+17)>5)box(0x5c5a35,u+4,1.1,v,7.4,1.7,2);
    for(const [v,d,c] of [[-51.3,1,brick],[62,-1,pave]]){
      flat(pave,-17,v+d*13,2.4,20);shape(disc,pave,-17,.3,v,15.4,.6,15.4);shape(disc,0x6c8f3e,-17,.42,v,7,.7,7);shape(disc,brick,-17,.8,v,3.6,1,3.6);
      if(k.detail)for(let i=0;i<8;i++){const a=i*pi/4+.4;box(0x5f8b3b,-17+Math.sin(a)*2.6,1.1,v+Math.cos(a)*2.6,1.1,.8,1.1);if(i%2)box(wood,-17+Math.sin(a)*6.6,.95,v+Math.cos(a)*6.6,1.9,.35,.7);}
      k.tree(-17,v,6);
    }
    for(const s of [-1,1])for(let i=0;i<5;i++)flat(brick,-17+s*(9+i*3.6),-51+3*Math.sin(i*1.3),4,2,.5,s*.5*Math.cos(i*1.3));
    for(const v of [-26.1,32.1]){shape(disc,0xd7b277,-40,.36,v,12,.7,12);for(const s of [-1,1])box(0xf4f2ea,-40+s*2.2,1,v,.8,.9,4.4);box(0xf4f2ea,-40,1,v,3.8,.9,.8);}
    // Pavilion of the square: 59 m of tiled roof on posts, open to the field.
    box(0xd8d0c0,-68.4,.8,-1.4,8.4,1,58);hipped(k,-68.4,-1.4,8.8,58,5.2,3.1,0x93402d,{over:1.1});pitched(k,-68.4,2,10.6,9,6.4,2.7,0x93402d);
    facet(k,ivoryP,[[-63,6.4,-2.2],[-63,6.4,6.2],[-63,8.9,2]],[1,0,0]);
    for(let i=0;i<13;i+=k.detail?1:3)for(const s of [-1,1])box(ivoryP,-68.4+s*3.9,3.2,-29+i*4.6,.4,3.9,.4);
    box(ivoryP,-72.2,2.4,-1.4,.3,2.6,56);for(let i=0;i<3;i++)box(0xbdb6a6,-62.9+i*.7,.9-i*.22,-1.4,.7,1.1-i*.25,56);
    hipped(k,-69.6,-61,5,11.6,3.6,1.2,0x9aa1a3);box(ivoryP,-69.6,1.9,-61,4.4,3.3,11);
    // Courts, in the colours of the satellite picture.
    const court=(u,v,w,d,yaw,out,inner)=>{flat(out,u,v,w,d,.5,yaw);const g=k.frame(u,v,yaw);for(const [a,b,e,f] of inner){g(0xf4f4ee,a,.33,b,e+.4,.6,f+.4);g(0x3f5f94,a,.36,b,e,.64,f);if(k.detail)g(0xf4f4ee,a,.38,b,e,.66,.16);}return g;};
    court(61,-42.4,31.4,27,-.09,0xe09a5c,[[-7.6,0,8.6,17.4],[7.6,0,8.6,17.4]]);
    for(const [u,v,w,d,out,ring] of [[54,-11.6,14.6,28,0x5b7396,0xd3bf62],[47.4,42.6,19.4,40,0xb7634d,0xd98d55]]){
      const g=court(u,v,w,d,-.08,out,[[0,0,w-3.4,d-5]]);
      for(const s of [-1,1]){g(ring,0,.4,s*(d/2-5.2),4.2,.7,5.4);g(steel,0,1.9,s*(d/2-.8),.24,3.4,.24);g(0xffffff,0,3.7,s*(d/2-1.7),1.9,1.2,.12);g(orange,0,3.4,s*(d/2-2.1),.5,.07,.5);}
    }
    // Civic plazas: pale paving, a stage, and steps towards the road.
    flat(pave,49,16,29,14,.6,-.13);flat(0xa79c8c,49,16,13,7,.74,-.13);
    flat(0xe6dccb,73,20,24,17,.6,-.13);for(let i=0;i<4;i++)flat(0xd1c5b1,82.5+i*.8,21,1,30-i,.95-i*.2,-.03);
    flat(0xece4d4,73,19.8,21,1,2.6,-.17);
    flat(pave,46.4,80,23,25,.55,-.12);for(const a of [pi/4,-pi/4])flat(0x9b8f7c,46.4,80,27,1.6,.7,a-.12);shape(disc,0x9b8f7c,46.4,.4,80,8,.8,8);
    for(let i=0;i<6;i++){const g=k.frame(38+i*3.4,62.6,-.1);g(white,0,1.9,0,.4,2.9,.4);}box(white,46.4,3.4,62.5,18,.35,.6);
    for(const [u,v,c] of [[40,74,0xd84d3b],[53,86,0x3a7fb8]]){box(c,u,1.6,v,.3,2.2,.3);k.beam(0xf0b83a,[u,2.7,v],[u+3,.7,v+.6],.4);box(c,u-1,2.7,v,2,.2,1.6);}
    // Clock tower by the northern road.
    flat(0xd9a996,30.7,-64,13,12,.55,-.44);
    const t=k.frame(30.7,-64,-.44);t(stone,0,1.1,0,3.4,1.4,3.4);t(ivoryP,0,4.6,0,1.9,6,1.9);t(0x93402d,0,7.8,0,2.5,.4,2.5);t(ivoryP,0,9.1,0,2.2,2.2,2.2);
    for(let i=0;i<4;i++){const a=i*pi/2-.44;shape(dial,0xffffff,30.7+Math.sin(a)*1.12,9.1,-64+Math.cos(a)*1.12,1.6,1.6,.1,a);const f=k.frame(30.7,-64,a);f(ink,0,9.35,1.2,.1,.6,.06);f(ink,.2,9.1,1.2,.45,.1,.06);}
    hipped(k,30.7,-64,2.4,2.4,10.3,1.6,0x93402d,{yaw:-.44,over:.4});
    // The one-horned rhino of Ujung Kulon.
    const u=14,v=87,hide=0x59605f;flat(0xe6d3c0,u,v,12,10,.55,-.42);box(0xf3efe6,u,1.3,v,5.6,2,3);box(stone,u,2.4,v,5,.25,2.5);
    shape(body,hide,u,4.4,v,4.4,2.5,2.1);shape(body,hide,u+1.5,4.5,v,1.9,2.6,2.2);shape(body,hide,u-1.5,4.4,v,1.9,2.5,2.2);shape(body,hide,u+2.6,4.2,v,2,1.4,1.2);
    for(const a of [-1.4,1.4])for(const s of [-1,1])box(hide,u+a,3.1,v+s*.6,.6,1.4,.55);k.shape(tip,0xe8e2d0,u+3.3,5.1,v,.4,1.1,.4);for(const s of [-1,1])k.shape(tip,hide,u+2.1,5.1,v+s*.45,.35,.7,.35);
    for(const [x,z,h] of [[-46,-66,10],[-34,-70,9],[-28,-72,11],[-4,-66,10],[6,-62,9],[13,-50,9],[16,-36,11],[25,-34,10],[27,-20,9],[29,-12,11],[28,-2,10],[40,-60,9],[82,-34,11],[78,-16,9],[74,-4,10],[74,34,10],[64,30,9],[25,46,10],[22,56,11],[8,74,10],[-26,78,8],[-40,72,8],[-52,52,10],[-55,66,9],[26,82,10],[64,54,11],[66,72,9],[70,88,8],[-48,-40,8]])k.tree(x,z,h);
  }

  return [
    {group,id:'masjidPandeglang',name:'Masjid Agung Ar-Rahman Pandeglang',kind:'culture',h:32,pad:3,draw:masjidAgung,view:{zoom:78,bearing:52,pitch:17}},
    {group,id:'alunPandeglang',name:'Alun-Alun Pandeglang',alias:['Tugu Jam Pandeglang','Patung Badak Bercula Satu'],kind:'park',h:15,pad:3,draw:alunPandeglang,view:{zoom:205,bearing:18,pitch:48}}
  ];
}
