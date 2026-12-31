import { site, gold, red, sides, skin, hall, stairs } from '../../sumatra-architecture.js';

export const sites=[
  site("siger","Menara Siger",105.749798,-5.865348,-0.27,74,60,34,126,k=>{
    k.box(0xc6a47a,0,.5,0,68,1,49);
    hall(k,0,0,51,23,1,10,0xd49a44,null,13);
    // The gold shell spans the full depth. The valleys between points
    // rise into arches above the glazing, with flared tips at each end.
    for(const s of sides){
      const profile=(x,t)=>{
        const wave=Math.abs(Math.cos(Math.PI*x/7));
        const peak=15+wave**2.3*(10-5*Math.abs(x/28));
        const eave=8+4*(1-wave*wave);
        return [x*(1+.11*t*(x/28)**4),eave+(peak-eave)*t,s*(12.7*(1-t*t))];
      };
      skin(k,0xe4a30b,(u,v)=>profile(28*u,(v+1)/2),k.detail?96:48,k.detail?10:5);
      skin(k,0xb56a09,(u,v)=>{
        const [x,y,z]=profile(28*s,(v+1)/2);
        return [x,y,u*z];
      },1,8);
      for(let i=-4;i<=4;i++)k.box(red,i*6.1,5.5,s*11.8,.52,9,.56);
      // Tall central finial, red chevron trim and a pair of upswept horns.
      skin(k,0xffbd10,(u,v)=>{
        const t=(v+1)/2;
        return [u*(7-6*t),11+t*20,s*(13-11*t)];
      },2,1);
      for(const d of sides){
        k.beam(red,[0,10,s*13.3],[d*8,7.3,s*13.3],1);
        k.beam(red,[d*8,7.3,s*13.3],[d*10,10,s*13.3],.7);
        k.beam(0x8c3026,[d*1.8,24,s*6],[d*5,27,s*5],.55);
        for(let j=0;j<5;j++)k.box(0x8c3026,d*(4.3-j*.7),13+j*3.5,s*(12.1-j*1.92),.68,1.1,.7);
      }
    }
    k.box(gold,0,31,0,.48,5,.48);
    stairs(k,0,13,19,3,21);
    for(const s of sides){
      k.beam(red,[s*10,3.5,13],[s*10,1.4,25],.37);
      for(let i=0;i<4;i++)k.tree(s*(15+i*5),20,5+i%2);
    }
    k.text('MENARA SIGER',0,6.3,12.4,15);
  },16)
];
