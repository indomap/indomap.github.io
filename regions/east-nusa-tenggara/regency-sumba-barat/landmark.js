import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("tarung","Kampung Tarung",119.407536,-9.632339,-0.34,75,58,18,118,k=>{
    for(const s of N.sides)for(const i of [-1,0,1]){
      N.uma(k,i*16,s*18,14,17-2*Math.abs(i));
      k.box(N.slate,i*9,.9,s*4,5,1.8,3);
    }
    N.uma(k,-28,0,13,15,N.straw);
    for(const x of [14,17,20])k.box(N.wood,x,4,0,.6,8,.6);
  },42),
  N.site("praiijing","Kampung Prai Ijing",119.430913,-9.641557,0.32,62,88,17,139,k=>{
    for(let i=0;i<5;i++)for(const s of N.sides){
      const z=i*17-34;
      N.uma(k,s*15+Math.sin(i)*6,z,12,12+(i%3)*2,i%2?N.straw:N.palm);
    }
  },44)
];
