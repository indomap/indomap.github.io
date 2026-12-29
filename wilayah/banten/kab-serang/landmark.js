import { sign } from '../../../src/models/bsd-landmarks.js';
import { round, spot, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    mercusuarAnyer:[-105127,-12216.5,-2.62,18,18,62,[[9,0,7.8,4.5,4.5,7.8,0,9,-4.5,7.8,-7.8,4.5,-9,0,-7.8,-4.5,-4.5,-7.8,-0,-9,4.5,-7.8,7.8,-4.5]]],
    nolAnyer:[-105163,-12259,-2.62,14,14,9,[[7,0,6.1,3.5,3.5,6.1,0,7,-3.5,6.1,-6.1,3.5,-7,0,-6.1,-3.5,-3.5,-6.1,-0,-7,3.5,-6.1,6.1,-3.5]]]
  };
}

export function rows({ plans, white, stone, ink, steel, pi, taper, dome, palm, orb, dodeca, shaft, pole, drumA, group }){
  function mercusuar(k,p){
    const {box,shape}=k,iron=0xf7f6f1,shade=0xdcdcd6,face=y=>(4.6-2.85*(y-.8)/51.2)*Math.cos(pi/12);
    shape(dodeca,stone,0,.2,0,13,.4,13);shape(dodeca,shade,0,.6,0,10.6,.5,10.6);
    shape(shaft,iron,0,26.4,0,9.2,51.2,9.2);
    if(k.detail)for(const y of [8,15,22,29,36,43])shape(dodeca,shade,0,y,0,(4.61-2.85*(y-.8)/51.2)*2,.12,(4.61-2.85*(y-.8)/51.2)*2);
    for(let i=0;i<9;i++){
      const y=9.4+i*4.8,f=k.frame(0,0,0),w=i>6?.7:1;
      f(iron,0,y,face(y)+.05,w+.5,1.5,.34);f(ink,0,y,face(y)+.16,w,1.05,.3);f(iron,0,y,face(y)+.2,.1,1.05,.3);
      if(i%2)k.frame(0,0,pi)(ink,0,y,face(y)+.02,.8,.9,.3);
    }
    // Arched door, its hood, the plaque and the lamp above.
    k.shape(round,shade,0,.85,face(2)+.12,2.5,3.7,.5);k.shape(round,0x2c5a60,0,.85,face(2)+.32,1.7,3.1,.4);
    box(iron,0,2.3,face(2)+.42,.12,2.9,.4);
    for(let i=-3;i<=3;i++)box(iron,i*.44,5.15-.045*i*i,face(5)+.2,.48,.2,.75);
    box(ink,0,6.4,face(6.4)+.1,2,1.35,.3);box(white,0,6.4,face(6.4)+.17,1.8,1.15,.3);
    sign(k,wall(0,0,0,2),'Z.M. WILLEM III',6.62,.3,'#20262b',face(6.4)+.36);sign(k,wall(0,0,0,2),'1885',6.12,.36,'#20262b',face(6.4)+.36);
    // Gallery on brackets, lantern and vane.
    for(let i=0;i<12;i++){const a=i*pi/6,r=k.frame(0,0,a);r(iron,0,51.3,1.95,.16,1.2,1);if(k.detail){r(iron,0,53.4,2.72,.09,1.2,.09);r(iron,0,53.95,2.65,1.45,.09,.09);r(iron,0,53.4,2.65,1.45,.06,.06);}}
    shape(dodeca,iron,0,52.4,0,5.8,.4,5.8);shape(dodeca,iron,0,53.2,0,3,1.3,3);
    shape(dodeca,0x7fa9b5,0,54.9,0,2.6,2.2,2.6);
    for(let i=0;i<6;i++)k.frame(0,0,i*pi/3)(iron,0,54.9,1.3,.12,2.2,.12);
    k.light(0xffe7a0,0,54.9,0,.9,1.3,.9);
    shape(dodeca,shade,0,56.1,0,3.3,.3,3.3);shape(dome,iron,0,56.2,0,3,2.4,3);shape(orb,iron,0,57.6,0,.6,.6,.6);box(ink,0,58.2,0,.07,1.2,.07);
    for(const [u,v,h] of [[-7.3,2.4,12],[7.2,-3.4,11],[-4,-7.4,10]])palm(k,u,v,h);
    shape(pole,white,6.6,4.5,4.4,.12,9,.12);box(0xd0202b,7.3,8.5,4.4,1.4,.45,.05);box(0xffffff,7.3,8.05,4.4,1.4,.45,.05);
    // Round terrace with the red letters and a globe held up in a hand.
    const {x,z}=spot(p,...plans.nolAnyer),buff=0xe3d2a0;
    shape(dodeca,stone,x,.3,z,13.6,.6,13.6);shape(drumA,buff,x,1,z,11.4,1.5,11.4);shape(drumA,0xf0e9d8,x,1.8,z,11,.12,11);
    for(const s of [-1,1])for(const t of [0,1])box(0x6a2f22,x-3.4+s*1.6,3.2,z-3.8+t*2.4,.3,2.8,.3);
    for(let i=0;i<7;i++)box(0x7a3828,x-5.1+i*.57,4.75,z-2.6,.14,.2,3.4);
    for(const t of [0,1])box(0x6a2f22,x-3.4,4.55,z-3.8+t*2.4,4,.22,.2);
    shape(taper,0xc98a5e,x-.6,3,z-.8,.9,2.4,.9);for(let i=0;i<4;i++)box(0xc98a5e,x-.6+Math.cos(i*pi/2)*.6,4.3,z-.8+Math.sin(i*pi/2)*.6,.3,1,.3);
    shape(orb,0x2a2522,x-.6,5.6,z-.8,3,3,3);shape(orb,0xc4592a,x-.35,5.75,z-.72,2.66,2.7,2.94);
    sign(k,wall(x,z+4.3,0,9),'Titik NOL Km',2.95,1.5,'#d8202a',0);sign(k,wall(x,z+4.3,pi,9),'Titik NOL Km',2.95,1.5,'#d8202a',.05);
    for(let i=-4;i<=4;i++)box(steel,x+i,2.05,z+4.25,.06,.5,.06);
  }

  return [
    {group,id:'mercusuarAnyer',name:'Mercusuar Cikoneng · Anyer',alias:['Mercusuar Anyer','Titik Nol Jalan Raya Pos'],kind:'landmark',h:60,parts:['nolAnyer'],pad:3,draw:mercusuar,view:{zoom:88,bearing:-128,pitch:14}}
  ];
}
