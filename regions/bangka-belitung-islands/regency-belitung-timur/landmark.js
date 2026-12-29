import { site, wood, sides, skin, hall } from '../../sumatra-architecture.js';

export const sites=[
  site("laskarPelangi","Replika SD Laskar Pelangi",108.15299,-2.96345,0.23,23,11,7,37,k=>{
    hall(k,0,0,20,7,0,3.7,0x937450,null,8);
    for(let i=-40;i<=40;i++)k.box(i%3?wood:0xb79771,i*.245,1.85,3.55,.048,3.7,.07);
    for(const x of [-8,2])k.box(0x49382e,x,1.45,3.65,1.6,2.9,.14);
    skin(k,0x745344,(u,v)=>[u*10.6,3.7+2.1*(1-Math.abs(v)),v*4.4],1,2);
    for(const s of sides)for(let i=0;i<7;i++)k.box(wood,s*10,3.7+i*.27,0,.25,.29,7-i);
    for(const x of [-6,-1,7])k.beam(wood,[x-1,0,6.5],[x,3.5,3.7],.14);
    k.text('SD MUHAMMADIYAH',0,3.3,3.78,5);
  },20)
];
