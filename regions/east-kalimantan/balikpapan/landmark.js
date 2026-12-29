import * as K from '../../borneo-kit.js';
export const sites=[
  K.site("batakan","Stadion Batakan",116.943319,-1.233137,-1.06,246,218,36,379,k=>{
    K.stadium(k,242,210,36,K.blue,1,false);
  },51),
  K.site("monperaBpn","Monumen Perjuangan Rakyat Balikpapan",116.822274,-1.279117,0.22,36,25,17,55,k=>{
    for(let i=0;i<4;i++)k.box(K.white,0,i+.5,0,22-i*4,1,15-i*2);
    const bronze=0x67503b;
    k.beam(bronze,[0,4,0],[0,17,0],.13);
    for(const s of K.sides)k.box(s>0?K.red:K.white,2,15.4+s*.65,0,4,1.3,.15);
    for(let i=-1;i<=1;i++){
      const x=i*2.6,z=i?0:2,y=8-Math.abs(i);
      for(const s of K.sides){
        k.beam(bronze,[x+s*.9,4,z+s*.6],[x,y,z],.4);
        k.beam(bronze,[x,y+1.8,z],[s*.3,y+2.5+s*.6,0],.32);
      }
      k.shape(K.globe,bronze,x,y+1,z,1.7,3,1.5);
      k.shape(K.globe,bronze,x,y+2.8,z,1.1,1.3,1.1);
    }
  },18)
];
