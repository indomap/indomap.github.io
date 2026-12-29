import * as THREE from 'three';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    museumSangiran:[442585,140877,0.0000,95.5,59.5,24,[[-42.5,30,-42,9,-38,-5,-25,-16,-7,-23.5,9,-25.5,22,-21,49,-9,53,-4,41,2,43,26,21,30,-5,33,-15,34,-25,19]]],
    gadingSangiran:[442669,140893,2.4700,11,3.2,9,[[-5.5,-1.6,5.5,-1.6,5.5,1.6,-5.5,1.6]]]
  };
}

export function rows({ group, pi, tau, white, drum, on, range, both, lane }){
  // A block on a convex outline, u and v in pairs.
  function block(k,list,y0,y1,top,side){
    const q=list.map(([u,v])=>[u,y1,v]),n=q.length,mu=list.reduce((s,p)=>s+p[0],0)/n,mv=list.reduce((s,p)=>s+p[1],0)/n;facet(k,top,q);
    range(n,i=>{const [a,b]=[list[i],list[(i+1)%n]],d=[b[1]-a[1],0,a[0]-b[0]],s=d[0]*(a[0]-mu)+d[2]*(a[1]-mv)<0?-1:1;facet(k,side,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],d.map(v=>v*s));});
  }

  // Sangiran: a ribbed golden cone among flat grey terraces, and the tusk gate.
  function sangiran(k,p){
    const {box,beam}=k,n=k.detail?40:16,deck=0x6d6e6c,wallc=0xb9b8b2,cone=0xd8964a;
    // Terraced wings around the north and the two slabs in the south.
    const o=[[-41,17],[-41.5,8],[-37,-5],[-25,-15.5],[-7,-22.5],[8,-24.5]],q=[[-29,17],[-28,6],[-21,-2],[-14,-7],[-5,-13],[7,-13]];
    range(5,i=>block(k,[o[i],o[i+1],q[i+1],q[i]],0,5.2,i%2?deck:0x767774,wallc));
    block(k,[[8,-12],[9,-24],[21,-19],[33,-6],[15,7]],0,5,0x595b59,wallc);block(k,[[34,-13],[41,-11],[50,-4],[50,-2],[42,1],[34,-4]],0,3.2,0xa8483c,wallc);
    range(5,i=>lane(k,o[i],o[i+1],.7,5.8,1.3,white));const e=[[9,-24.6],[16,-22.2],[23,-18],[29,-12],[34,-5]];range(4,i=>lane(k,e[i],e[i+1],.9,4,8,0xf1efe8));
    block(k,[[-24,7],[-13,5],[-6,28],[-14,32]],0,8,0x9aa0a2,0xd5d4ce);block(k,[[15,9],[26,8],[26,25],[18,27]],0,7,0x9aa0a2,0xd5d4ce);
    range(4,i=>box(0x3f7fa8,-9.6+i*2.1,4,9.4+i*5.8,.5,5,4.6,.3));block(k,[[-6,11],[14,9],[14,18],[-3,20]],0,5.4,0x7f9ba6,0x3f6f8c);if(k.detail)range(6,i=>lane(k,[-5+i*3.6,11],[-3.6+i*3.4,20],.25,5.55,.2,white));
    range(8,i=>{const a=(i-3.5)*pi/8,b=a+pi/8;block(k,[[26,16.5],[26+Math.cos(a-pi/16)*13,16.5+Math.sin(a-pi/16)*8.5],[26+Math.cos(b-pi/16)*13,16.5+Math.sin(b-pi/16)*8.5]],0,5.6,0x4a4c4b,0xe6e4dc);});
    // The cone on its glazed drum.
    k.shape(n>20?new THREE.CylinderGeometry(.5,.5,1,n):drum,0x4c4a47,0,2.7,0,26,5.4,26);k.shape(drum,wallc,0,5.5,0,27,.5,27);if(k.detail)range(24,i=>{const a=i*tau/24;box(0x47606a,Math.sin(a)*13.05,3,Math.cos(a)*13.05,2.4,3.4,.2,a);});
    k.shape(new THREE.CylinderGeometry(.115,.5,1,n,1,true),cone,0,13.4,0,23.4,15.4,23.4);
    range(k.detail?40:0,i=>{const a=i*tau/40,s=Math.sin(a),c=Math.cos(a);beam(i%2?0xb87836:0xe6ab62,[s*11.7,5.75,c*11.7],[s*2.75,21.1,c*2.75],.13);});
    k.shape(drum,0xa9a59b,0,21.6,0,6,1.2,6);k.shape(drum,0xe9e7e0,0,22.4,0,5,.6,5);
    // Granite wall with the walking figure at the entrance.
    const w=wall(19,-21.2,2.62,14),f=k.frame(w.x,w.z,w.yaw);f(0x56585a,0,3.2,1.1,13,5.6,.6);f(0x3e4042,0,.6,1.2,13.2,1.2,.8);
    if(k.detail){for(const [u,y,a,b] of [[-5.3,5.1,.5,.6],[-5.2,4.2,.6,1.3],[-5.45,3,.3,1.4],[-4.9,3,.3,1.3]])f(0xf4f3ee,u,y,1.45,a,b,.1);sign(k,w,'MUSEUM MANUSIA PURBA SANGIRAN',4.5,.62,'#f4f3ee',1.5,.9);sign(k,w,'The Homeland of Java Man',3.5,.7,'#f4f3ee',1.5,.9);}
    for(const [x,z] of [[-32,24],[-22,31],[0,29],[9,29]])k.tree(x,z,8);
    // Two crossing tusks over the way in.
    const g=on(k,p,'gadingSangiran'),t=k.detail?12:5;
    both(s=>{g.shape(drum,0xe9ddc2,s*4.2,.3,0,2.4,.6,2.4);g.shape(drum,0x4d4f50,s*4.2,1.2,0,2,1.3,2);g.shape(drum,0xe9ddc2,s*4.2,2,0,2.3,.5,2.3);
      const c=i=>{const a=i/t*1.68;return [s*4.2*Math.cos(a),2.2+6.5*Math.sin(a),s*.24];};range(t,i=>g.beam(i>t*.7?0xf6f0df:0xe9dcbd,c(i),c(i+1),.58*(1-i/t)**.6+.12));
      g.box(0x5b5b57,s*2.75,1.5,-.9,.8,3,.8);});
    g.box(0xe5e3dc,0,3.5,-.9,6.6,1.1,.5);sign(g,wall(0,-.6,0),'MUSEUM PURBAKALA',3.8,.38,'#4a4a48',.05);sign(g,wall(0,-.6,0),'SANGIRAN',3.33,.52,'#4a4a48',.05);
  }

  return [
    {group,id:'museumSangiran',name:'Museum Manusia Purba Sangiran',alias:['Museum Sangiran','Museum Purbakala Sangiran'],kind:'culture',h:24,parts:['gadingSangiran'],pad:1,draw:sangiran,view:{zoom:74,bearing:128,pitch:27}}
  ];
}
