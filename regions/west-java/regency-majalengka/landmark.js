import { mass, rect } from '../../../src/models/state-companies/kit.js';
import { at, glaze, sign } from '../../../src/models/bsd-landmarks.js';
import { facet, spot, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    kertajati:[146403.9,52055.1,0.6800,268.1,270.5,5,[[98,-132,134,-135,134,-112,112,-112,112,-87,96,-87,98,35,64,35,65,133,-77,135,-79,38,-113,38,-116,-84,-133,-83,-134,-128]]],
    // The runway, 3000 m, and its long taxiway in the axes of the terminal.
    kertajatiRunway:[147243,51535,-0.8706,3040,62,1,[[-1520,31,1520,31,1520,-31,-1520,-31]]]
  };
}

export function rows({ white, ball, half, taxi, crb }){
  function kertajati(k,p){
    const slope=0xf3efe6,grey=0x8f9597;
    // Measured from the centre used for the ground: 25.9 m east and 18 m south.
    const o=spot(p,146378,52037),q=([a,b])=>[a+o.x,b+o.z];
    const line=(a,b,w,y,c)=>{
      const len=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/len*w/2,nz=(b[0]-a[0])/len*w/2;
      facet(k,c,[[a[0]+nx,y,a[1]+nz],[b[0]+nx,y,b[1]+nz],[b[0]-nx,y,b[1]-nz],[a[0]-nx,y,a[1]-nz]]);
    };
    const apron=[[-363,-128],[-370,-413],[310,-425],[317,-133]].map(q);facet(k,0xc3b9a4,apron.map(([x,z])=>[x,.55,z]));
    for(const path of taxi)for(let i=1;i<path.length;i++){line(q(path[i-1]),q(path[i]),25,.5,0x6d7274);line(q(path[i-1]),q(path[i]),.9,.62,0xe2b93b);}
    const r=spot(p,147243,51535,-.8706),e=(u,v)=>at(r,u,v);
    line(e(-1520,0),e(1520,0),60,.62,0x53585b);
    for(const s of [-1,1]){
      line(e(-1500,s*28),e(1500,s*28),.9,.72,white);
      for(let i=0;i<8;i++)line(e(s*1492,-24.5+i*7),e(s*1462,-24.5+i*7),2.6,.74,white);
      for(const v of [-10,10])line(e(s*1190,v),e(s*1130,v),8,.74,white);
    }
    for(let i=0;i<48;i++)line(e(-1410+i*60,0),e(-1380+i*60,0),.9,.74,white);
    for(let i=0;i<(k.detail?51:26);i++)for(const s of [-1,1]){const [x,z]=e((i/(k.detail?50:25)-.5)*3000,s*31);k.box(0xffe2a0,x,.9,z,.7,.7,.7);}
    for(let i=0;i<14;i++){const u=-300+i*46,[x,z]=q([u,-150]),[a,b]=q([u,-215]);line([x,z],[a,b],.7,.68,0xe2b93b);}
    // Pier along the apron.
    const pier=q([-3,-96]),hall=q([0,0]);
    mass(k,rect(pier[0],pier[1],246,40),0,15,{style:'plain',wall:0xe9e6dc,roof:slope,parapet:0});
    glaze(k,rect(pier[0],pier[1],246.4,40.4),5,13.4,0x4d7484,8.4,4);
    k.box(slope,pier[0],15.8,pier[1],252,1.6,43);
    // Vaults that rise in three waves towards the entrance.
    mass(k,rect(hall[0],hall[1]-20,212,110),0,16,{style:'plain',wall:0xe4e0d4,roof:slope,parapet:0});
    glaze(k,rect(hall[0],hall[1]-20,212.4,110.4),4,15,0x4d7484,11,4.4);
    for(let i=0;i<10;i++){
      const u=hall[0]+(i-4.5)*21.2,m=Math.abs(i-4.5),len=112-(4.5-m)*9;
      k.shape(half,i%2?0xefe9dc:slope,u,16+(4.5-m)*.7,hall[1]-76+len/2,21,15,len,0);
      k.shape(half,slope,u,18+(4.5-m)*.9,hall[1]-62,17,20,26,0);
      if(k.detail){k.box(0x3f6272,u,20+(4.5-m)*.7,hall[1]-76+len+.2,12,3.4,.3);k.shape(ball,0x3f6272,u,27.8+(4.5-m)*.9,hall[1]-62,5,1.6,12);}
    }
    const wide=[hall[0]-1,hall[1]+75];
    mass(k,rect(...wide,132,116),0,17,{style:'plain',wall:0xe4e0d4,roof:slope,parapet:0});
    glaze(k,rect(...wide,132.4,116.4),4,15.4,0x4d7484,11.4,4.4);
    k.box(slope,wide[0],18,wide[1]+4,142,2,126);
    for(let i=0;i<13;i++)k.beam(0xd8b04a,[wide[0]+(i-6)*10.6,17,wide[1]+66],[wide[0]+(i-6)*10.6,3,wide[1]+60],.5);
    const face=wall(wide[0],wide[1]+67,0,130);
    sign(k,face,'BANDAR UDARA INTERNASIONAL JAWA BARAT KERTAJATI',18.1,1.7,'#1d4f6b',.4);
    // Raised drive in front of the doors, bridges to the aircraft, control tower.
    k.box(0xa8a59b,wide[0],5.4,wide[1]+80,190,1,14);for(let i=-4;i<=4;i++)k.box(0x9c998f,wide[0]+i*20,2.6,wide[1]+80,2,5.2,2);
    for(let i=0;i<7;i++){const u=pier[0]+(i-3)*34;k.box(0xdfe3e2,u,6.4,pier[1]-31,4,3.2,24);k.box(grey,u,6.2,pier[1]-43,6,3.6,6);k.box(grey,u,2.4,pier[1]-41,1.4,4.8,1.4);}
    const tower=spot(p,146003,51546);
    k.box(0xe9e6dc,tower.x,15,tower.z,7,30,7);k.box(0x3f6272,tower.x,31.6,tower.z,11,4,11);k.box(slope,tower.x,34.2,tower.z,12.4,1,12.4);
    if(k.detail){for(let i=0;i<10;i++)for(const s of [-1,1])k.tree(hall[0]+s*(92+i%3*9),hall[1]+60+i*9,6+i%3);}
  }

  return [
    {id:'kertajati',group:crb,name:'Bandara Kertajati · BIJB',kind:'transit',h:38,pad:12,parts:['kertajatiRunway'],draw:kertajati,view:{zoom:520,bearing:62,pitch:34}}
  ];
}
