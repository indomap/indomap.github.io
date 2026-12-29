import { sign } from '../../../src/models/bsd-landmarks.js';
import { grow, wordmark } from '../../../src/models/state-companies/kit.js';
import { facet, hipped, row, spot, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    alunPemalang:[281714,78389.8,-.06,116.9,126.5,8,[[-18.5,-62.7,37.7,-61.1,45.9,-57.3,49.4,-50.9,58.4,34,55.9,46.3,47,52.2,-28.9,63.2,-40.4,58,-44.7,46.8,-58.4,-50.3,-51.3,-60.9,-41.1,-63.2]]],
    pemalangMasjid:[281591,78426.7,1.1526,34,28,18,[[-11.6,-14,11.6,-14,11.6,14,-11.6,14]]],
    pemalangSerambi:[281624,78422,1.51,32,27,42,[[-16,-13.5,16,-13.5,16,13.5,-16,13.5]]]
  };
}

export function rows({ group, pi, glass, dark, drum, octa, ball, rock, tip, shapeOf, paving, turned, part, flat, trail, shade, jets }){
  // Pemalang: letters by the road, the fountain, a giant pineapple and the white mosque.
  function pemalang(k,p){
    const at=(x,z,r)=>spot(p,x,z,r),W=(x,z)=>{const q=at(x,z);return [q.x,q.z];};
    flat(k,p.path,0,.4,paving,0x9a5a4a);flat(k,grow(p.path,-5),.4,.56,0x92995d);
    trail(k,[W(281664,78378),W(281767,78378)],4.4,.72,paving);
    trail(k,[W(281718,78330),W(281719.7,78352)],7,.72,0xa8604f);
    trail(k,[W(281720,78388),W(281722,78443)],5,.72,paving);
    const f=at(281719.7,78359.3),n=at(281720,78384);
    k.shape(drum,paving,f.x,.45,f.z+3,37,.5,34);k.shape(drum,0xcabfa9,n.x,.5,n.z+1,20,.52,20);
    // Octagonal steps with a star and the green basin.
    k.shape(octa,0x9b7f68,f.x,.75,f.z,21.6,.7,21.6);k.shape(octa,0xdccfb0,f.x,.95,f.z,20.4,.7,20.4);k.shape(octa,0xc4ae88,f.x,1.25,f.z,14.6,.6,14.6);
    k.shape(octa,0xe6dcc2,f.x,1.5,f.z,10.6,.8,10.6);k.m.shape(octa,0x3f7f6c,f.x,1.92,f.z,9.2,.12,9.2,0,true);
    for(let i=0;i<4;i++)k.frame(f.x,f.z,i*pi/2)(0x8b6a52,0,1.6,7.6,5,.8,1.6);
    k.shape(octa,0xe6dcc2,f.x,2.2,f.z,1.6,1,1.6);if(k.detail){jets(k,f.x,f.z,2,1.9,3.4,12);k.beam(0xe8f4f6,[f.x,2.6,f.z],[f.x,5.2,f.z],.14);}
    // Pineapple with studded skin and a crown of leaves.
    k.shape(octa,0xe9e4d6,n.x,1.1,n.z,3,1.2,3);k.shape(ball,0xd98f22,n.x,3.5,n.z,2.7,3.9,2.7);
    if(k.detail)for(let j=0;j<7;j++)for(let i=0;i<10;i++){
      const a=(i+j%2/2)*pi/5,t=(j-3)*.36,r=1.36*Math.cos(t);k.shape(rock,j%2?0xf0b23a:0xe5a12d,n.x+r*Math.sin(a),3.5+1.95*Math.sin(t),n.z+r*Math.cos(a),.42,.42,.42);
    }
    for(let j=0;j<3;j++)for(let i=0;i<7;i++){const a=(i+j/2)*2*pi/7,r=1.5-j*.5,b=[Math.sin(a),Math.cos(a)];
      facet(k,j%2?0x3f8a3c:0x579f43,[[n.x+b[1]*.3,5.1,n.z-b[0]*.3],[n.x-b[1]*.3,5.1,n.z+b[0]*.3],[n.x+b[0]*r,6.3+j*.55,n.z+b[1]*r]],[b[0],.6,b[1]]);
      facet(k,0x35702f,[[n.x+b[1]*.3,5.1,n.z-b[0]*.3],[n.x-b[1]*.3,5.1,n.z+b[0]*.3],[n.x+b[0]*r,6.3+j*.55,n.z+b[1]*r]],[-b[0],-.6,-b[1]]);}
    // Colourful letters over a blue wave on a stone wall.
    const l=turned(k,at(281703,78334.5,pi-.06));
    l.box(0x9a5148,0,.6,1.6,16,.5,3.4);l.box(0x87938f,0,1.7,0,14.4,2.4,.8);l.box(0xcfc6b4,0,2.98,0,14.8,.16,1.1);
    l.shape(shapeOf([[-7,0],[7,0],[6.6,1.5],[4.4,1.7],[1.8,.9],[-.6,.5],[-2.6,1],[-4.6,.4]],.3),0x3aa0e6,0,3.06,0,1,1,1);
    [['P',-5.7,2.6,'#2f8fe0'],['e',-4.1,2.2,'#d84a6b'],['m',-2.2,2.2,'#2a9d6f'],['a',-.35,2.3,'#f2b21c'],['l',.95,3,'#2c9be8'],['a',2.2,2.3,'#2f6fd6'],['n',3.85,2.4,'#2a3f9d'],['g',5.6,3.5,'#c92f4d']]
      .forEach(([c,u,h,color],i)=>{for(const s of [1,-1])wordmark(l,c,s*u*1,4.4+i*.16+(c==='g'?.1:0),s*.28,h,s>0?0:pi,color,'italic bold');});
    if(!k.detail)for(let i=0;i<8;i++)l.box([0x2f8fe0,0xd84a6b,0x2a9d6f,0xf2b21c,0x2c9be8,0x2f6fd6,0x2a3f9d,0xc92f4d][i],-5.7+i*1.6,4.4+i*.16,0,1.2,1.7,.3);
    shade(k,p,[[281668,78336],[281677,78345],[281690,78348],[281669,78353],[281683,78358],[281672,78368],[281742,78341],[281754,78348],[281746,78360],[281758,78366],[281673,78392],[281684,78398],[281676,78408],[281688,78412],[281678,78424],[281689,78430],[281748,78394],[281758,78402],[281752,78414],[281760,78424],[281746,78430]],12);
    masjidPemalang(k,p);
  }

  function masjidPemalang(k,p){
    const m=part(k,p,'pemalangMasjid'),{box}=m,grey=0x8d959c,pale=0xf2f3f1,screen=0xc4cbcd;
    // Prayer hall: walls that lean out between slanting fins, a glazed top floor.
    const z=-5.5,a=8,b=9.6,out=t=>[[-a,-a],[a,-a],[a,a],[-a,a]].map(([x,y])=>[x*t/a,y*t/a]);
    box(pale,0,2.6,z,17,5.2,17);
    for(let i=0;i<4;i++){
      const f=turned(m,{x:0,z,yaw:i*pi/2});
      facet(f,screen,[[-a,5,a],[a,5,a],[b,11.4,b],[-b,11.4,b]],[0,0,1]);
      for(let j=0;j<=(k.detail?8:4);j++){const t=j/(k.detail?4:2)-1;f.beam(pale,[t*a,5,a+.1],[t*b,11.4,b+.25],.2);}
      if(k.detail)for(let y=0;y<5;y++)for(let x=0;x<16;x++)f.frame(-7.5+x,a+.3+y*.3,0)(0x5b6a72,0,5.9+y*1.15,0,.42,.6,.1);
      row(f,wall(0,8.3,0,15),7,12.5,1.7,1.5,{color:0x3f7fa6,out:.05,step:2.2});
      row(f,wall(0,8.5,0,15),4,.8,2.4,3.4,{color:glass,trim:0xffffff});
    }
    box(pale,0,11.7,z,20.4,.7,20.4);box(pale,0,13.3,z,16.6,2.8,16.6);box(pale,0,14.9,z,19,.6,19);
    hipped(m,0,z,13,13,15.2,2.2,0x4d5459,{over:0});m.shape(tip,0xb6bcc0,0,17.2,z,1.1,1.8,1.1);
    // Grey cube with a square of Kufic lines, and the white porch.
    box(grey,6.6,6,8.4,10,12,11);box(pale,-5,2.8,8.4,13.2,5.6,11);box(0xd9dbd8,-5,5.7,8.4,14,.4,12);
    for(const [x,y,yaw] of [[6.6,14,0],[11.7,8.4,pi/2]]){const f=m.frame(x,y,yaw);f(pale,0,8.6,0,4.4,4.4,.2);
      if(k.detail)for(let i=0;i<5;i++){f(grey,0,7+i*.8,.12,3.7,.3,.1);f(grey,-1.6+i*.8,7.4+i%2*1.2,.12,.3,1.5,.1);}}
    row(m,wall(-5,13.9,0,12),4,.6,2.2,4,{color:dark,trim:0xffffff});
    // Forecourt with the street pergola and the tall minaret.
    const s=part(k,p,'pemalangSerambi');
    s.box(0xc9cac6,0,.15,0,32,.3,27);
    s.box(pale,-1.5,5.6,8.4,29,.6,8);s.box(grey,-1.5,5.95,8.4,27,.12,6);
    for(let i=0;i<=8;i++)for(const v of [5,11.8])s.box(pale,-15.4+i*3.45,2.8,v,.5,5.4,.5);
    s.box(pale,-15.4,2.8,8.4,.5,5.2,7);
    sign(s,wall(-6,12.45,0,8),'MASJID AGUNG',4.1,1,'#6b6f72',.1);sign(s,wall(-6,12.45,0,8),'Nurul Kalam Pemalang',2.9,.8,'#6b6f72',.1);
    for(let i=0;i<=16;i++)s.box(0xa4aaad,-15.5+i*1.95,.9,13.2,.08,1.2,.08);s.box(0xa4aaad,0,1.5,13.2,31.4,.08,.08);
    const t=turned(s,{x:12.4,z:-7,yaw:0});
    t.box(pale,0,19,0,5,38,5);t.box(grey,0,4,0,5.6,8,5.6);t.box(dark,0,2.2,2.85,2.6,4,.1);
    for(let i=0;i<4;i++){const f=t.frame(0,0,i*pi/2);f(screen,0,23,2.52,2.8,28,.12);if(k.detail)for(let y=0;y<20;y++)f(y%2?0x7e8b93:pale,0,10+y*1.38,2.62,y%2?1.8:2.5,.5,.1);}
    t.box(grey,0,38.3,0,5.4,.6,5.4);t.box(pale,0,39.8,0,3.4,2.4,3.4);t.shape(tip,0xb6bcc0,0,41,0,1,1.8,1);
  }

  return [
    {group,id:'alunPemalang',name:'Alun-Alun Pemalang',alias:['Masjid Agung Nurul Kalam','Patung Nanas Pemalang'],kind:'landmark',h:43,parts:['pemalangMasjid','pemalangSerambi'],pad:6,draw:pemalang,view:{zoom:150,bearing:118,pitch:26}}
  ];
}
