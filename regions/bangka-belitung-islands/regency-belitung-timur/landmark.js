import { site, wood, sides, skin, hall } from '../../sumatra-architecture.js';

export const sites=[
  site('museumKata','Museum Kata Andrea Hirata',108.164124,-2.967072,Math.PI-.5,26,19,9,44,k=>{
    const colors=[0xffc637,0x4f9dcc,0xb54d76,0x48af8e,0xeb6032,0x895aa7];
    hall(k,0,-2,22,11,0,4.2,0xffc632,0x915644);
    for(let i=-5;i<=5;i++){
      k.box(colors[(i+5)%6],i*2,2.2,3.7,1.95,4,.24);
      k.box(0x233746,i*2,2,3.87,1.22,i?2.1:3.8,.16);
      if(k.detail)k.box(0xfff0d7,i*2,2.5,4,1.2,.12,.14);
    }
    for(let i=-14;i<=14;i++)if(Math.abs(i)>2)k.box(colors[(i+14)%6],i*.76,1,8,.68,2+.3*Math.cos(i),.16);
    k.text('MUSEUM KATA',0,4,4.2,8,0,'#98274f');
  }),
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
