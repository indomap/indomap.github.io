import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("ntWaeRebo","Kampung Adat Wae Rebo",120.28398,-8.76932,0,95,95,16,137,k=>{
    N.circle(k,0x788849,.24,68,.48);
    for(let i=0;i<26;i++){
      const a=i*2.4,r=38+i%6;
      k.tree(r*Math.sin(a),r*Math.cos(a),8+i%7);
    }
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      k.box(0x64554d,4.7*Math.sin(a),.95,4.7*Math.cos(a),1.9,.7,1,a);
    }
    N.circle(k,0x84745d,.55,10,1.1);
    for(let i=0;i<7;i++){
      const a=[0,.86,1.73,2.48,3.83,4.61,5.47][i],radius=[26,25,28,30,28,24,26][i];
      const x=radius*Math.sin(a),z=radius*Math.cos(a),h=i===0?15:12+i%3,r=i===0?10:8;
      N.circle(k,N.wood,1,r*1.8,2,x,z);
      N.skin(k,i%2?0x302825:0x3e322c,(u,v)=>{
        const t=(1+v)/2,b=r*(1-.97*t)**.85;
        return [x+b*Math.sin(u*Math.PI),1.3+t*(h-1.3),z+b*Math.cos(u*Math.PI)];
      },k.detail?28:14,5);
      for(let j=1;j<5;j++)N.circle(k,0x584638,1.3+(h-1.3)*j/5,2*r*(1-.97*j/5)**.85+.1,.11,x,z);
      k.frame(x,z,a)(N.ink,0,1.25,-r*.9,1.7,2.5,1.6);
      if(k.detail)for(let j=0;j<16;j++){
        const u=j*Math.PI/8;
        k.beam(N.wood,[x+r*Math.sin(u),1.4,z+r*Math.cos(u)],[x,h,z],.14);
      }
      for(let j=0;j<4;j++)k.frame(x,z,a)(N.wood,0,.35+j*.17,-r-1.5+j*.36,2,.34+j*.32,.4);
      k.box(N.wood,x,h,z,.3,1.6,.3);
    }
  },46),
  N.site("katedralRuteng","Katedral Ruteng",120.462005,-8.618618,-0.201,42,66,40,104,k=>{
    N.church(k,39,57,36,0xf4dfb8,N.slate,true);
    k.box(0xf4dfb8,0,21,-7,10,15,10);
    for(const s of N.sides)for(const t of N.sides){
      k.box(N.ink,s*5,25,-7+t*1.4,.25,5,1.5);
      k.box(N.ink,s*1.4,25,-7+t*5,1.5,5,.25);
    }
    N.tier(k,0,-7,28,12,12,9,N.slate,N.white);
    N.cross(k,0,38,-7,4);
  },30),
  N.site("liangBua","Museum Mini Liang Bua",120.444258,-8.530616,0,16,12,8,25,k=>{
    N.gallery(k,16,12,4.9,N.cream,N.red,3);
  },30)
];
