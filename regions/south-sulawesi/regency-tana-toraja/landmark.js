import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("burake","Patung Yesus Buntu Burake",119.866366,-3.095129,-0.5,108,88,43,127,k=>{
    S.circle(k,0xd4c8b4,.4,50,.8);
    S.blessing(k,false);
    for(let i=0;i<32;i++){
      const a=(i-15.5)*.083,f=k.frame(0,0,a);
      f(0x719aa6,0,3,33,3.3,.36,5);
      for(const s of [-1,1]){
        f(S.slate,0,3.6,33+s*2.4,.12,1.6,.12);
        f(S.white,0,4.4,33+s*2.4,3,.12,.12);
      }
      if(i%4===0)f(S.slate,0,1.5,33,.64,3,.64);
    }
    for(const s of S.sides){
      k.box(0x719aa6,s*26,3,9,14,.4,5);
      for(let i=0;i<7;i++)k.box(S.slate,s*(13+i),.55+i*.15,9,1.1,1.1+i*.30,5);
      for(let i=0;i<8;i++)k.tree(s*(29+i*2),-14+7*Math.sin(i),7+i%5);
    }
  },24)
];
