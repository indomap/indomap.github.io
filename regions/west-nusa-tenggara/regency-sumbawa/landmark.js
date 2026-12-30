import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("ntIstanaDalamLoka","Istana Dalam Loka",117.427316,-8.504358,0.01,30,58,18,92,k=>{
    for(const x of [-7,7]){
      N.hall(k,x,-4,12,35,3,6,N.wood,null,4);
      N.gable(k,x,-4,9,14,38,8,N.straw,N.palm);
      for(const s of N.sides)for(let i=0;i<11;i++){
        const z=i*3.3-20;
        k.box(N.teak,x+s*5,1.5,z,.58,3,.58);
        k.box(N.ink,x+s*6,6,z,.3,3,1.5);
      }
    }
    k.box(N.wood,0,3,15,26,.65,4);
    N.skin(k,N.straw,(u,v)=>[u*2.6,1.55*(1-v),22+v*6],1,1);
    for(const s of N.sides)k.beam(N.wood,[s*2.6,4,16],[s*2.6,1,28],.26);
  },30)
];
