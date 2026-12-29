import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("warugaSawangan","Waruga Sawangan",124.96499,1.391794,0.81,44,33,4,70,k=>{
    for(const s of S.sides)for(let i=0;i<6;i++)for(let j=0;j<8;j++){
      const h=1.1+(i*3+j*5)%7*.24,x=s*(3+i*3.5),z=(j-3.5)*3.8,c=[0x978e7f,0x78796a,0xada38d][(i+j)%3];
      k.box(c,x,h/2,z,1.65,h,1.55);
      k.shape(S.roof,c,x,h+.7,z,2.1,1.5,2);
      if(k.detail)k.box(S.slate,x,h*.68,z+.78,.64,.32,.04);
    }
  },34)
];
