import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("ratenggaro","Kampung Adat Ratenggaro",119.003055,-9.627721,0.4,92,106,25,155,k=>{
    k.box(0x957e58,0,.14,0,26,.28,72);
    for(const s of N.sides){
      N.uma(k,s*7,s*42,11,17,0x665442);
      for(let j=-4;j<=4;j++)k.box(0x84796b,s*30,.6,j*9,1.4,1.2,8.7);
    }
    for(let i=0;i<13;i++)k.tree(38*Math.sin(i*2.4),45*Math.cos(i*2.4),9+i%6);
    for(const s of N.sides)for(let i=-2;i<=2;i++){
      const x=s*(18-i+3*Math.sin(i*4)),z=i*17+2*s;
      N.uma(k,x,z,12+i%3,24-2*Math.abs(i)+(s-1),i%2?0x64503e:0x75624e);
      for(let j=0;j<4;j++)k.box(N.wood,x-s*(6+j*.65),1.3-j*.3,z,.75,2.6-j*.6,3);
      k.box(0x7d7769,s*4,.8,i*11,3,1.6,4);
      k.box(0xb4a583,s*4,1.7,i*11,4,.4,5);
    }
  },38),
  N.site("rumahBudayaSumba","Rumah Budaya Sumba",119.215122,-9.433306,0,53,25,17,84,k=>{
    N.uma(k,-16,0,15,16);
    N.hall(k,9,-3,26,14,1,5,N.sand,N.palm,5);
    N.stairs(k,9,4,5,1,4);
  },30)
];
