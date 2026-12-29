import { at, sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, row, spot, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    banjarKA:[188941.4,132123.91,-.0323,92,16.6,12,[[-46,-8.2,46,-8.2,46,8.4,-46,8.4]]],
    peronBjr:[188935.34,132111.94,-.0484,86,8.8,8,[[-43,-4.4,43,-4.4,43,4.4,-43,4.4]]]
  };
}

export function rows({ group, pi, white, glass, stone, gold }){
  // Banjar: long tiled station with a higher hall, and the old shed over the
  // first platform. The front, +z, looks south.
  function banjar(k,p){
    const {box,beam,detail}=k,tile=0x6f4a3c,dado=0x5a6873,line=0xb8452f,iron=0x8b969c;
    const part=(x,z,w,d,h)=>{box(white,x,h/2,z,w,h,d);box(dado,x,.65,z,w+.2,1.3,d+.2);box(line,x,1.42,z,w+.24,.16,d+.24);};
    part(0,-2.8,90,10.4,4.1);pitched(k,0,-2.8,92,12.6,4,2.6,tile);
    for(const x of [-39,37]){part(x,2.6,x<0?12:14,10,4.1);hipped(k,x,2.4,x<0?12:14,11,4.1,2.8,tile,{over:.7,eave:line});}
    part(4,-1.6,29,12.6,5.4);hipped(k,4,-1.6,29,12.6,5.4,4.4,tile,{over:1.1,eave:line});
    // Lower roof over the doors with the name board standing on it.
    const f=wall(4,4.7,0,29);
    facet(k,tile,[[-11.6,4.7,4.6],[15.6,4.7,4.6],[16,3.7,7.6],[-12,3.7,7.6]]);facet(k,0x8a7a6a,[[-11.6,4.5,4.6],[15.6,4.5,4.6],[16,3.5,7.6],[-12,3.5,7.6]],[0,-1,0]);box(line,2,3.6,7.6,28.2,.3,.16);
    for(const x of [-11,-4,3,10,15])box(white,x,1.85,7,.42,3.7,.42);
    box(0xdfe7ee,1,5.35,7,9.2,1.9,.24);for(const s of [-1,1])box(white,1+s*3.4,4.3,6.9,.18,1.4,.18);
    sign(k,wall(1,7.1,0,9),'BANJAR',5.35,1.1,'#2466a8',.04);
    row(k,f,3,.15,5.2,3.1,{color:0x3a4043,trim:white,u:-5,step:6.4});row(k,f,1,1.4,5,1.8,{color:glass,trim:white,u:11});
    if(detail)for(const u of [-11.4,-5,1.4])for(let i=-4;i<=4;i++)box(0xd8dcda,4+u+i*.56,1.5,5.1,.09,2.6,.09);
    for(const [x,w,n] of [[-22,21,5],[24.5,11,3]])row(k,wall(x,2.4,0,w),n,1.5,2.3,1.7,{color:glass,trim:0xffffff});
    for(const x of [-39,37])row(k,wall(x,7.6,0,12),3,1.5,1.8,1.7,{color:glass,trim:0xffffff});
    row(k,wall(0,-8,pi,88),detail?20:8,.95,1.6,2.3,{color:0x51666c,trim:0xffffff});
    // Platform shed: posts, brackets and a raised middle roof of grey sheets.
    const o=spot(p,188935.34,132111.94,-.0484),g=k.frame(o.x,o.z,o.yaw),q=(u,y,v)=>{const [a,b]=at(o,u,v);return [a,y,b];};
    g(stone,0,.4,0,86,.8,8.6);g(gold,0,.83,-3.7,86,.06,.25);
    pitched(k,o.x,o.z,85,8.6,4.6,1.9,iron,o.yaw);{const [a,b]=at(o,0,0);pitched(k,a,b,72,3.4,6.3,.9,0x7a868d,o.yaw);}
    for(const s of [-1,1])g(0x9fb0ba,0,6.2,s*1.5,71,.8,.12);
    const m=detail?15:8;for(let i=0;i<m;i++)for(const s of [-1,1]){const u=(i/(m-1)-.5)*82;g(0xaab4b8,u,2.7,s*3.5,.24,4,.24);if(detail){beam(iron,q(u,3.6,s*3.5),q(u+1,4.7,s*3.5),.07);beam(iron,q(u,3.6,s*3.5),q(u-1,4.7,s*3.5),.07);}}
    for(const s of [-1,1]){
      facet(k,0x9fb0ba,[q(s*42.3,4.7,-4),q(s*42.3,4.7,4),q(s*42.3,6.6,0)],[s*Math.cos(o.yaw),0,0]);
      g(0xf5f5f0,s*42.6,5.1,0,.16,1.5,3.8);const [a,b]=at(o,s*42.7,0);sign(k,wall(a,b,o.yaw+s*pi/2,4),'Banjar',5.1,.9,'#59636a',.03);
    }
  }

  return [
    {group,id:'banjarKA',name:'Stasiun Banjar',kind:'transit',h:11,pad:2,parts:['peronBjr'],draw:banjar,view:{zoom:68,bearing:-28,pitch:22}}
  ];
}
