import { white, slate } from '../../province-kit.js';
import { church, stone, cream } from '../../eastern-architecture.js';

export const sites=[
  {id:'youtefa',name:'Jembatan Youtefa',lon:140.7134529,lat:-2.5945849,h:68,zoom:630,pitch:24,angle:-0.26704,bearing:104,
    outline:[[-16,-241,16,-241,16,241,-16,241]],draw:k=>{
      const steel=0xd33127;
      k.box(slate,0,10,0,23,2,478);
      for(const x of [-11,0,11])k.box(white,x,11.4,0,.45,1,478);
      for(const z of [-215,0,215]){
        k.box(cream,0,4,z,27,10,10);
        k.box(stone,0,.4,z,30,2,14);
      }
      for(const origin of [-215,0]){
        const n=k.detail?32:16;
        const point=(x,i)=>[x,12+54*Math.sin(Math.PI*i/n),origin+215*i/n];
        for(let i=0;i<n;i++){
          for(const s of [-1,1]){
            const a=point(10*s,i);
            k.beam(steel,a,point(10*s,i+1),1.6);
            if(i)k.beam(white,a,[a[0],11,a[2]],.23);
          }
          if(i>1&&i<n-2)k.beam(steel,point(i%2?10:-10,i),point(i%2?-10:10,i+1),.65);
        }
      }
      for(let j=-28;j<=28;j++)for(const x of [-5.5,5.5])k.box(white,x,11.06,j*8,.24,.1,4);
    }},
  {id:'kristusRajaJayapura',name:'Katedral Kristus Raja Jayapura',lon:140.7215094,lat:-2.5312024,h:25,zoom:76,pitch:32,
    outline:[[-22,-23.5,22,-23.5,22,23.5,-22,23.5]],draw:k=>{
      church(k,18,37,24,0x657c83,white);
    }}
];
