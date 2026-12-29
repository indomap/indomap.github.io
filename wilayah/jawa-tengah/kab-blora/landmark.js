import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, row, spot, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    cepuKA:[526312.04,107577.96,-2.5303,50.6,11.7,9,[[5.8,5.8,5.7,2.9,25.3,2.9,25.2,-5.8,-25.3,-5.8,-25.2,1.6,-4.3,1.6,-4.2,5.8]]],
    cepuPeron:[526319.59,107591.31,-2.5129,59,18.3,12,[[-29.3,9.1,29.5,9.1,29.3,-9.1,-29.5,-9.1]]]
  };
}

export function rows({ group, pi, white, dark, glass }){
  // Cepu: a low white station with hipped roofs, and the wide timber train shed
  // that spans the first track, with a louvred lantern on its ridge.
  function cepu(k,p){
    const {box}=k,roof=0x6a3a2f;
    box(white,0,2.3,-2.1,50.4,4.6,7.4);box(0x5a5f63,0,.6,-2.1,50.6,1.2,7.6);
    for(const [u,w] of [[-15,20.4],[15.4,19.8]]){
      hipped(k,u,-2.1,w,7.4,4.6,2.8,roof,{over:.55});
      row(k,wall(u,1.6,0,w),5,1.3,1.5,2.3,{color:glass,trim:0xffffff});
    }
    // Higher hall in the middle with the entrance.
    box(white,.7,3.2,0,10,6.4,11.4);box(0x5a5f63,.7,.6,0,10.2,1.2,11.6);
    hipped(k,.7,0,10,11.4,6.4,3.8,roof,{over:.6});
    box(dark,.7,1.8,5.75,4,3.4,.12);box(0x77838a,.7,4,6,8,.26,1.6);
    row(k,wall(.7,5.7,0,9),4,4.7,1.3,1,{color:glass,trim:0xffffff});
    sign(k,wall(.7,5.7,0,9),'STASIUN CEPU',6,.7,'#2b4aa0',.1);
    // Shed: posts on both platforms, clear of the tracks.
    const s=spot(p,526319.59,107591.31,-2.5129),F=k.frame(s.x,s.z,s.yaw),c=Math.cos(s.yaw),n=Math.sin(s.yaw),q=(u,y,v)=>[s.x+u*c+v*n,y,s.z-u*n+v*c],L=58.4,
      rust=0x74403a,board=0xdad7cb,out=[c,0,-n];
    F(0x92989a,0,.35,4.7,L,.7,4.6);F(0xe4b63c,0,.74,2.6,L,.06,.26);
    F(0x92989a,0,.35,-7.7,L,.7,2.4);F(0xe4b63c,0,.74,-6.7,L,.06,.24);
    for(const v of [8.6,4.3,-7.6]){const m=k.detail?12:6;for(let i=0;i<=m;i++){const u=(i/m-.5)*(L-1);F(0x4b4f52,u,3.05,v,.26,6.1,.26);if(k.detail&&v!==8.6)for(const e of [-1,1])k.beam(0x4b4f52,q(u,5,v),q(u,5.9,v+e*1.2),.08);}}
    const slope=(v0,y0,v1,y1,len)=>{
      facet(k,rust,[q(-len/2,y0,v0),q(len/2,y0,v0),q(len/2,y1,v1),q(-len/2,y1,v1)]);
      facet(k,0x4a4e50,[q(-len/2,y0-.25,v0),q(len/2,y0-.25,v0),q(len/2,y1-.25,v1),q(-len/2,y1-.25,v1)],[0,-1,0]);
      for(const e of [-1,1])k.beam(0xa9604e,q(e*len/2,y0-.05,v0),q(e*len/2,y1-.05,v1),.24);
    };
    for(const e of [-1,1]){
      slope(e*9.3,6.1,e*2.3,9.2,L);slope(e*3.3,10.3,0,11.8,L-1);
      F(0x59666b,0,9.7,e*2.2,L-1.4,1.3,.14);
      // Boarded gable: chamfered opening, lattice lights, louvres.
      const u=e*(L/2-.5),g=(pts,color=board,o=0)=>{for(const d of [-1,1])facet(k,color,pts.map(([v,y])=>q(u+e*o,y,v)),out.map(w=>w*d));};
      g([[-9.1,6],[9.1,6],[2.3,9],[-2.3,9]]);g([[-9.1,6],[-8.9,4.6],[-7.4,5.9]]);g([[9.1,6],[8.9,4.6],[7.4,5.9]]);
      g([[-2.3,9],[2.3,9],[2.3,10.5],[0,11.6],[-2.3,10.5]]);
      if(k.detail){
        const f=k.frame(...[0,2].map(i=>q(u,0,0)[i]),s.yaw+e*pi/2);
        for(let j=0;j<8;j++){f(0x3e4d55,(j-3.5)*1.06,7.55,.12,.9,1.1,.16);if(j%2)f(board,(j-3.5)*1.06,7.55,.2,.9,.08,.12);}
        for(let j=0;j<4;j++)f(0x5d6b72,(j-1.5)*1.02,9.6,.12,.86,1.5,.16);
        f(white,0,6.65,.3,3.4,.95,.2);
      }
      const w=q(u+e*.45,0,0);sign(k,wall(w[0],w[2],s.yaw+e*pi/2,4),'CEPU',6.65,.8,'#24418c',.02,.3);
    }
  }

  return [
    {group,id:'cepuKA',name:'Stasiun Cepu',kind:'transit',h:12.5,parts:['cepuPeron'],pad:2,draw:cepu,view:{zoom:60,bearing:298,pitch:15}}
  ];
}
