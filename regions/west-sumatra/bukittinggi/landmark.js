import { site, wood, white, ink, sides, clock, gonjong } from '../../sumatra-architecture.js';

export const sites=[
  {id:'smNgaraiSianok',name:'Ngarai Sianok',lon:100.3582,lat:-0.3046,h:12,zoom:1180,bearing:252,pitch:24,
    outline:[[-36,-22,36,-22,36,22,-36,22]],draw:k=>{
      for(let j=-6;j<=6;j++){
        k.box(wood,j*5,1,0,5.1,.5,4);
        for(const s of sides)k.box(wood,j*5,1.9,s*1.9,5.1,.17,.2);
        for(const s of sides)k.box(wood,j*5,1.4,s*1.9,.25,2.8,.25);
      }
      for(const x of [-24,24])k.building(x,6,8,7,7,wood,ink);
      for(let i=-5;i<=5;i++)k.tree(i*5,14,5+i%3);
    }},
  site("jamGadang","Jam Gadang",100.369546,-0.305204,-0.59,59,56,29,91,k=>{
    k.box(0xc89972,0,.14,0,58,.28,55);
    for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){
      const x=i*8,z=j*7.5;
      k.box((i+j)%2?0xd8c4ac:0xe8d5ba,x,.32,z,7.8,.2,7.3);
      if(Math.abs(i)===3&&j%2){
        k.box(white,x,.7,z,6,1,7);
        k.box(0x698839,x,1.3,z,5.4,.4,6.4);
        k.tree(x,z,8);
      }
    }
    for(let i=0;i<3;i++)k.box(i%2?ink:white,0,.5+.27*i,0,16-i*2,.4,16-i*2);
    for(const s of sides){
      for(let i=0;i<9;i++)k.box(white,0,1.2+.27*i,s*(8-i*.47),4.8,.34,.53);
      for(const t of sides)k.beam(white,[t*2.4,1.9,s*8],[t*2.4,4.1,s*4],.4);
      for(let i=-1;i<=1;i++){
        const x=i*11;
        k.box(0x557337,x,.64,s*21,9,.54,4.8);
        for(const t of sides)k.box(0x374e2a,x,1,s*21+t*2.1,9,.72,.68);
      }
    }
    for(const s of sides)for(let j=-2;j<=2;j++){
      k.box(ink,s*19,3,j*11,.22,5.5,.22);
      k.box(white,s*19,5.8,j*11,.75,.9,.75);
      k.box(wood,s*17,.92,j*11,1,.75,4);
    }
    for(let i=0;i<4;i++){
      const w=6.7-i*.36;
      k.box(white,0,3+i*5.6,0,w,5.6,w);
      k.box(0xc2b4a2,0,.55+i*5.6,0,w+.5,.5,w+.5);
      if(i<3)for(const s of sides)for(const t of sides){
        k.box(ink,t*.73,3+i*5.6,s*w/2,.75,2.55,.13);
        k.box(ink,s*w/2,3+i*5.6,t*.73,.13,2.55,.75);
      }
    }
    clock(k,19.8,2.22,2.9,['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']);
    k.box(wood,0,22.7,0,7,.7,7);
    for(const s of sides)gonjong(k,s*1.65,0,23,5,7,4.6);
  },17)
];
