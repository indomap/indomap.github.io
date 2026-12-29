import * as THREE from 'three';
import { at } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    pantaiBaron:[410950,215340,0.0000,440,696,16,[[-338,595,-344,420,-310,350,-250,315,-212,260,-234,180,-242,80,-192,60,-150,118,-115,80,-90,30,-62,-50,-82,-92,40,-82,88,-38,86,5,40,50,12,140,4,220,20,280,70,340,96,420,96,544,58,530,-19,521,-97,526,-207,562,-273,604]]],
    mercuBaron:[411019.4,215588.2,-.29,34,56,42,[[-17,-42,12,-42,14,-12,16,10,-13,14,-14,-24]]]
  };
}

export function rows({ group, pi, glass, cone, rock, range, both, chance, onGround, pond }){
  // Baron: a drowned valley between limestone cliffs, a river pool behind the bar of
  // sand, blue outriggers and the white lighthouse on the eastern cliff.
  function baron(k,p){
    const {box,beam}=k,sand=0xb8916a,wet=0x8d6f55,sea=0x10475a;
    const lay2=(c,y,q)=>facet(k,c,q.map(([u,v])=>[u,y,v]));
    pond(k,[[-62,-50],[-84,-92],[-15,-66],[40,-80],[82,-55],[60,-30],[-10,-18],[-45,-36]],.55,0x3f8a90);
    lay2(sand,.8,[[-10,-20],[-62,-46],[-66,-20]]);lay2(sand,.8,[[-10,-20],[-62,-46],[-45,-34]]);
    const bar=[[-46,70,77],[-34,60,79],[-20,-66,82],[-8,-70,88],[4,-76,86],[16,-82,72],[28,-88,56],[40,-94,36]],up=(u,v)=>[u,Math.max(.8,k.ground(u,v)+.45),v];
    range(7,i=>{const [a,b,c]=bar[i],[d,e,f]=bar[i+1],n=i<2?3:9;if(i===1){range(3,j=>facet(k,sand,[up(60+j*19/3,a),up(60+(j+1)*19/3,a),up(60+(j+1)*22/3,d),up(60+j*22/3,d)]));facet(k,sand,[[60,.8,-34],[60,.8,-20],[-10,.8,-20]]);return;}
      range(n,j=>facet(k,sand,[up(b+(c-b)*j/n,a),up(b+(c-b)*(j+1)/n,a),up(e+(f-e)*(j+1)/n,d),up(e+(f-e)*j/n,d)]));});
    facet(k,wet,[[-94,.8,40],[36,.8,40],[18,.3,84],[-122,.3,82]]);facet(k,wet,[[-240,.9,62],[-190,.9,56],[-172,.3,92],[-242,.3,108]]);
    // The sea in the bay, out to the coast of the map.
    const rows=[[82,-122,20],[118,-150,14],[180,-238,8],[260,-216,8],[285,-222,24],[318,-256,56],[352,-316,76],[420,-348,98],[480,-348,100]];
    range(8,i=>{const [a,b,c]=rows[i],[d,e,f]=rows[i+1];pond(k,[[b,a],[c,a],[f,d],[e,d]],.4,sea);});pond(k,[[-242,102],[-172,90],[-150,118],[-238,180]],.4,sea);
    const rim=[[-348,593],[-273,604],[-207,562],[-97,526],[-19,521],[58,530],[100,545]];range(6,i=>{const [a,b]=[rim[i],rim[i+1]];pond(k,[[a[0],480],[b[0],480],b,a],.4,sea);facet(k,0x15506a,[[a[0],.4,a[1]],[b[0],.4,b[1]],[b[0],-4.9,b[1]+7],[a[0],-4.9,a[1]+7]]);});
    // Surf: broken lines across the bay and along the eastern cliff.
    range(k.detail?5:2,j=>range(14,i=>{const u=-140+i*11,w=v=>94+j*19+Math.sin(v*.035+j*2)*7;if(chance(i,j)>.2)facet(k,0xe6efec,[[u,.62,w(u)],[u+11,.62,w(u+11)],[u+11,.62,w(u+11)+1+chance(j,i+1)*1.6],[u,.62,w(u)+1+chance(j,i)*1.6]]);}));
    range(k.detail?22:0,i=>{const q=i/22,v=250+q*230,u=v<285?8:v<350?24+(v-285)*.8:78+(v-350)*.15;k.shape(rock,0xeef3f0,u-4-chance(i,3)*12,.45,v,9+chance(i,5)*8,.7,12);});
    // Limestone foot of the cliffs.
    const cliff=[[90,8],[64,34],[40,48],[22,86],[14,118],[8,180],[7,260],[24,286],[56,318],[76,352],[-94,34],[-122,80],[-150,122],[-172,92],[-238,180],[-216,260],[-256,318],[-316,352]];
    range(cliff.length,i=>{const [u,v]=cliff[i];range(k.detail?4:1,j=>{const s=5+chance(i,j)*7,s2=u>-60?1:-1,x=u+s2*(1+chance(j,i)*5),z=v+(j-1.5)*8;k.shape(rock,j%2?0x8b8069:0xa3967a,x,s*.18,z,s,s*1.1,s*1.3);});});
    // Blue outriggers drawn up on the bar and in the pool.
    const boat=(u,v,yaw,i)=>{const o=Math.max(0,k.ground(u,v)-.6),f0=k.frame(u,v,yaw),f=(c,a,y,...r)=>f0(c,a,y+o,...r),c=i%4===3?0xeef0ec:i%2?0x2a86c4:0x3aa0d6,P=(a,y,b)=>{const [x,z]=at({x:u,z:v,yaw},a,b);return [x,y+o,z];};f(c,0,1.35,0,6,.75,1.05);f(0x7a5236,0,1.76,0,5.4,.08,.7);both(s=>{beam(c,P(s*2.8,1.35,0),P(s*4.6,2,0),.32);if(k.detail){beam(0xf3f1e8,P(-3,1.05,s*2),P(3,1.05,s*2),.12);beam(0xe6c15a,P(s*1.6,1.85,-2),P(s*1.6,1.85,2),.08);}});};
    range(k.detail?20:6,i=>{const n=k.detail?20:6;boat(-56+i*120/n,-8+Math.sin(i*1.7)*2,1.5+Math.sin(i)*.12,i);});range(k.detail?14:5,i=>boat(-60+i*(k.detail?8:22),18+i%2*2,1.62,i+1));range(k.detail?5:2,i=>boat(-60+i*7,-58-i%2*7,.3+i*.2,i));
    if(k.detail)range(8,i=>{const u=66+i%2*7,v=-30+i*6.6,o=Math.max(.8,k.ground(u,v));box(0xe9e2d2,u,o+1.1,v,.1,2.2,.1);k.shape(cone,[0xd8573f,0xe8c84a,0x3f8fc0][i%3],u,o+2.4,v,3,.9,3);});
    // Lighthouse, 40 m: three octagonal stages with ring galleries, red-roofed quarters.
    const g=onGround(k,p,'mercuBaron'),y=Math.max(...[[-6,-6],[6,-6],[-6,6],[6,6],[0,0]].map(q=>g.ground(...q)))+.6,oct=(c,h,t,r,q=r)=>g.shape(new THREE.CylinderGeometry(q,r,1,8).rotateY(pi/8),c,0,y+h+t/2,0,1,t,1),pale=0xf3f3ee;
    g.box(0x8a8578,0,y-3,-9,27,6.2,38);g.box(0xd8cfa8,0,y+.4,-9,26,.4,37);both(s=>{g.box(pale,s*13.2,y+1.2,-9,.25,1.3,37.6);g.box(pale,0,y+1.2,-9+s*18.8,26.4,1.3,.25);});
    let r=4.7,h=0;for(const [t,q] of [[9.6,4.4],[9.8,3.95],[9.4,3.5],[7.6,3.2]]){oct(pale,h,t,r,q);const a=q;h+=t;oct(0xe2e4df,h-1.3,1.3,a,a+1.1);oct(pale,h,.35,a+1.25);if(k.detail)range(8,i=>{const b=i*pi/4+pi/8,c=(i+1)*pi/4+pi/8;g.beam(0xc9d2d6,[Math.sin(b)*(a+1.1),y+h+1.4,Math.cos(b)*(a+1.1)],[Math.sin(c)*(a+1.1),y+h+1.4,Math.cos(c)*(a+1.1)],.07);g.beam(0xc9d2d6,[Math.sin(b)*(a+1.1),y+h+.3,Math.cos(b)*(a+1.1)],[Math.sin(b)*(a+1.1),y+h+1.4,Math.cos(b)*(a+1.1)],.07);
        const e=i*pi/4,m=(r+q)/2*.924+.02;for(const j of i%2?[.3,.72]:[.5]){const f=g.frame(Math.sin(e)*m,Math.cos(e)*m,e);f(0x4a6470,0,y+h-t+t*j,.05,.7,1.2,.4);}});r=a-.05;}
    oct(0x50585c,h+.35,2.4,1.9);oct(0x9fc4cc,h+.9,1.5,2);oct(0x2f3538,h+2.7,1.1,2.2,.7);g.beam(0x2f3538,[0,y+h+3.6,0],[0,y+h+5.4,0],.08);
    for(const [u,v,w,d] of [[-5.5,-11.5,11,9],[6,-13,11,10],[-1,-31.4,21,9.6]]){const e=v<-25?Math.max(g.ground(u-8,v),g.ground(u+8,v),y-2):y;g.box(pale,u,e+.6,v,w,6,d);row(g,wall(u,v-d/2,pi,w),2,e+1,1.5,1.5,{color:glass});row(g,wall(u,v+d/2,0,w),2,e+1,1.5,1.5,{color:glass});hipped(g,u,v,w,d,e+3.6,2.6,0xb0432f,{over:1});}
  }

  return [
    {group,id:'pantaiBaron',base:0,name:'Pantai Baron · Gunungkidul',alias:['Pantai Baron','Mercusuar Tanjung Baron','Mercusuar Baron'],kind:'park',h:43,parts:['mercuBaron'],pad:4,draw:baron,view:{minY:-6,zoom:300,bearing:152,pitch:22}}
  ];
}
