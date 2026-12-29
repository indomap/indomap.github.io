import { wood } from '../../province-kit.js';

export const sites=[
  {id:'piaynemo',name:'Gardu Pandang Piaynemo',lon:130.2705962,lat:-0.5641724,h:10,zoom:60,pitch:38,bearing:323,
    outline:[[-16.5,-17,16.5,-17,16.5,17,-16.5,17]],draw:k=>{
      for(let i=0;i<20;i++){
        k.box(wood,0,1+i*.3,14-i*.85,3.3,.35,1);
        for(const s of [-1,1])k.box(wood,s*1.5,1.6+i*.3,14-i*.85,.16,1.5,.16);
      }
      for(const s of [-1,1]){
        k.beam(wood,[s*1.5,2.4,14],[s*1.5,8,-2],.14);
        for(let j=-2;j<=2;j++)k.box(wood,j*2,3.5,-6+s*3,.35,7,.35);
        k.box(wood,s*5,7.8,-6,.2,1.5,7);
      }
      for(let i=0;i<15;i++)k.box(0xb37a43,0,7,-9+i*.45,10,.3,.42);
      for(let i=-5;i<=5;i++)k.box(wood,i,7.7,-9,.15,1.5,.15);
      k.box(wood,0,8.5,-9,10.3,.18,.2);
      for(const s of [-1,1])for(let i=0;i<4;i++)k.tree(s*(8+i%2*4),i*5-5,8);
    }}
];
