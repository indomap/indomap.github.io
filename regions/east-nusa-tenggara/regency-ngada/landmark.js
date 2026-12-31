import * as N from '../../nusa-architecture.js';
export const sites=[
  {...N.site("benaNgada","Kampung Adat Bena",120.986082,-8.877165,-0.28,64,116,18,158,k=>{
    k.box(0xa08b6d,0,.25,59,34,.5,11);
    // Nine levels stepping down the central court towards the entrance.
    for(let i=-4;i<=4;i++){
      const z=i*12,h=.6+(4-i)*.56,w=16+i*.65+1.4*Math.sin(i*1.5);
      k.box(0x947967,0,h/2,z,2*w+13,h,12.05);
      k.box(0xb8a17c,0,h,z,2*w+12,.14,11.85);
      for(const s of N.sides){
        const x=s*w+.8*Math.sin(i*3+s),r=6.7+Math.cos(i*4+s)*1.15;
        for(let j=0;j<8;j++)k.box(0x716761,s*(2+j*1.5),h-.18,z+6,1.42,.62,.55);
        for(const t of N.sides)for(const j of [-3,0,3])k.box(N.palm,x+t*3.8,h+.6,z+j,.46,1.2,.46);
        k.box(N.wood,x,h+2.6,z,9,3.3,9);
        N.gable(k,x,z,h+4,12,11,r,N.palm,i%3?0x54392a:0x6d4f39);
        k.box(N.ink,x-s*4.5,h+2.4,z,.2,2.6,2);
        k.box(N.wood,x-s*5,h+.86,z,3,.25,8);
        k.box(0x958476,x-s*5.7,h+3.7,z,3.6,.24,9);
        for(const t of N.sides)k.box(N.wood,x-s*7,h+2.1,z+t*3.8,.25,3.2,.25);
        if(i%2===0){
          k.box(N.wood,x,h+r+4.5,z,.5,1.8,.5);
          if(s===1)N.gable(k,x,z,h+r+5,2,2,1.2,N.straw,N.palm);
          const u=s*4;
          if(s>0){
            k.box(N.wood,u,h+1.4,z,3,2.8,3);
            N.gable(k,u,z,h+2.8,4.5,4.5,4,N.straw,N.palm);
          }else{
            k.box(N.wood,u,h+2.1,z,.55,4.2,.55);
            k.shape(N.cone,N.straw,u,h+5,z,5.6,3.5,5.6);
          }
        }else{
          k.box(0x685e54,s*5,h+1.1,z,1.2,2.2,1);
          k.box(0x81776b,s*3,h+.48,z+1,2.3,.94,2.8);
        }
      }
      for(let j=0;j<3;j++)k.box(0x89796a,0,h-j*.18,z+6+j*.44,3,.23,.48);
    }
  },36),keep:(x,z)=>Math.abs(x)<17&&z>57&&z<67},
  N.site("lebijaga","Stadion Lebijaga",120.972564,-8.784453,-0.12,188,115,14,297,k=>{
    N.stadium(k,183,113,14,N.red,.56,false);
  },30)
];
