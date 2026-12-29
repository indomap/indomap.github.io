import { at } from '../../../src/models/bsd-landmarks.js';
import { facet } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    tuguKartasura:[431797.5,151349.4,1.3963,10.3,10.2,10,[[.9,5.1,-2.3,4.7,-4.6,2.4,-5.1,-.7,-3.7,-3.6,-.9,-5.1,2.3,-4.7,4.6,-2.4,5.1,.7,3.7,3.6]]]
  };
}

export function rows({ group, pi, tau, white, gold, drum, octagon, onion, rock, range, both }){
  // Tugu Kartasura: a flared pillar with Garuda above a ring of four fighters.
  function kartasura(k){
    const {box,beam}=k,bronze=0x4a4038,skin=0x6a5a48;
    range(20,i=>{const a=i*pi/10;box(i%2?0x2b2b2b:0xf2f0ea,Math.sin(a)*4.7,.25,Math.cos(a)*4.7,1.46,.5,.55,a);});
    k.shape(drum,0xe6d8b4,0,.55,0,8.6,1.1,8.6);k.shape(drum,0x58783c,0,1.1,0,8,.3,8);
    range(k.detail?26:10,i=>{const n=k.detail?26:10,a=i*tau/n;k.shape(rock,i%3?0xd8324e:0x4f7a36,Math.sin(a)*3.5,1.35,Math.cos(a)*3.5,1,.9,1);});
    k.shape(octagon,bronze,0,1.3,0,4.6,1,4.6);k.shape(octagon,0x3a332d,0,1.9,0,3.8,.4,3.8);
    // Pillar, square and swept out at the foot.
    const w=[[2,1.05],[2.5,.76],[3.3,.58],[4.4,.5],[8,.47],[8.15,.62],[8.4,.62]];
    range(w.length-1,i=>{const [[y,a],[t,b]]=[w[i],w[i+1]];for(const [s,c] of [[1,0],[-1,0],[0,1],[0,-1]]){const q=(u,r,h)=>c?[u*r,h,c*r]:[s*r,h,u*r];facet(k,0xe9dcb8,[q(-1,a,y),q(1,a,y),q(1,b,t),q(-1,b,t)],[s,.1,c]);}});facet(k,gold,[[-.62,8.4,-.62],[.62,8.4,-.62],[.62,8.4,.62],[-.62,8.4,.62]]);
    // Shield of five fields and the bird with raised wings.
    const shield=(r,z,c)=>facet(k,c,[[-r,7.9,z],[r,7.9,z],[r,7,z],[0,6.4-(r-.5),z],[-r,7,z]],[0,0,1]);shield(.62,.58,gold);shield(.52,.62,0x2f7d3e);
    box(0xc92a2a,-.25,7.6,.65,.44,.46,.04);box(white,.25,7.6,.65,.44,.46,.04);box(white,-.25,7.1,.65,.44,.46,.04);box(0xc92a2a,.25,7.1,.65,.44,.46,.04);box(0x222222,0,7.35,.69,.36,.36,.04);
    const bird=0xb08a3e;k.shape(rock,bird,0,8.95,.1,.7,1.2,.6);k.shape(rock,bird,.06,9.65,.2,.36,.42,.4);box(gold,.2,9.62,.4,.12,.1,.3);
    both(s=>range(5,i=>beam(i%2?0x9a7631:bird,[s*.25,9-i*.1,.05],[s*(.42+i*.15),10.4-i*.24,-.05],.12)));
    // Fighters: soldier, prince, standard-bearer, soldier.
    const man=(a,r,coat,legs,hat,arms)=>{const f=k.frame(Math.sin(a)*r,Math.cos(a)*r,a),P=(u,y,v)=>{const [x,z]=at({x:Math.sin(a)*r,z:Math.cos(a)*r,yaw:a},u,v);return [x,2.1+y,z];};
      if(legs===gold){f(0xc79a3d,0,2.75,0,.62,1.3,.5);f(0x4a3018,0,2.75,.27,.2,1.3,.04);}else both(s=>beam(legs,P(s*.22,0,s*.18),P(s*.12,1.25,0),.15));
      f(coat,0,3.85,0,.68,1,.42);beam(skin,P(0,2.2,0),P(0,2.5,0),.1);k.shape(rock,skin,...P(0,2.52,.02),.36,.44,.38);
      if(hat)k.shape(onion.pad,hat,...P(0,2.56,0),.52,.46,.52);
      for(const [u,y,v,e,g,h] of arms){beam(coat,P(u>0?.36:-.36,2.1,0),P(u,y,v),.1);beam(skin,P(u,y,v),P(e,g,h),.08);}return P;};
    man(-pi/2,1.35,0x3f5238,0x3f5238,0x3f5238,[[-.8,1.9,.4,-1.1,2.1,.9],[.5,1.6,.4,.1,1.7,.8]]);
    man(0,1.4,bronze,gold,0x2e2723,[[-.55,1.6,.1,-.2,1.35,.35],[.55,1.6,.1,.2,1.35,.35]]);
    const P=man(pi/2,1.35,bronze,0x54463a,0x7a3a30,[[.6,2.5,.3,.7,3.1,.4],[-.6,1.6,.3,-.3,1.4,.6]]);beam(0x54463a,P(.7,1.2,.4),P(.7,5,.4),.05);
    const [x,y,v]=P(.7,4.95,.4);both(s=>{facet(k,0xc92a2a,[[x,y,v],[x,y-.5,v],[x+1.4,y-.65,v+.2],[x+1.4,y-.15,v+.2]],[0,0,s]);facet(k,white,[[x,y-.5,v],[x,y-1,v],[x+1.4,y-1.15,v+.2],[x+1.4,y-.65,v+.2]],[0,0,s]);});
    const Q=man(pi,1.35,0x3f5238,0x3f5238,0x3f5238,[[-.5,1.7,.5,.1,1.7,.7],[.5,1.6,.3,.2,1.6,.7]]);beam(0x2a2724,Q(-.6,1.5,.5),Q(.5,2,.8),.06);
  }

  return [
    {group,id:'tuguKartasura',name:'Tugu Kartasura',alias:['Bundaran Kartasura'],kind:'landmark',h:11,pad:1,draw:kartasura,view:{zoom:15,bearing:96,pitch:15}}
  ];
}
