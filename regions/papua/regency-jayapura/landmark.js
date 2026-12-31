import { bend } from '../../pitch.js';
import * as N from '../../eastern-sites.js';
import { circle, white, gold, red, slate } from '../../province-kit.js';

export const sites=[
  {id:'lukasEnembe',name:'Stadion Lukas Enembe',lon:140.5734941,lat:-2.5789517,h:37,zoom:345,pitch:31,
    outline:[[-108,-136,108,-136,108,136,-108,136]],draw:k=>{
      const n=k.detail?64:32;
      k.box(0xab5845,0,.5,0,98,1,127);
      for(const s of [-1,1])circle(k,0xab5845,.5,98,1,0,s*50);
      for(let i=-5;i<=5;i++)k.box(i%2?0x74a849:0x629342,0,1.1,i*9.6,68,.2,9.6);
      for(const s of [-1,1]){
        bend(k,s,0,9,9.28,1.3,white);
        for(const t of [-1,1]){
          k.box(white,t*3.66,2.5,s*52,.18,2.44,.18);
          k.box(white,t*9.16,1.24,s*49.25,.25,.1,5.5);
        }
        k.box(white,0,3.72,s*52,7.5,.18,.18);
        k.box(white,0,1.24,s*46.5,18.32,.1,.25);
        k.box(white,s*34,1.24,0,.22,.1,105);
        k.box(white,0,1.24,s*52,68,.1,.22);
        k.box(white,0,1.24,s*36,40,.1,.25);
        for(const t of [-1,1])k.box(white,t*20,1.24,s*44,.25,.1,16);
      }
      k.box(white,0,1.24,0,68,.1,.25);
      for(let i=0;i<n;i++){
        const a=i*Math.PI*2/n,c=Math.cos(a),s=Math.sin(a),f=k.frame(0,0,a);
        const r=1/Math.hypot(s/101,c/131),w=r*7/n;
        for(let j=0;j<5;j++)f(j%2?0x832e2b:0x602126,0,2+j*2,0.6*r+j*7,w,4+j*4,8);
        f(i%4<2?0x756456:0xb6a693,0,13,r-4,w,26,5);
        f(white,0,16,r,3.4,32,1.4);
        f(white,0,32+3*c*c,r-17,w*1.08,3,39);
        f(red,0,30,r,w,.9,2);
        f(slate,0,31,r-35,w,.9,2);
        f(white,0,33+3*c*c,r-17,.5,1,38);
        if(k.detail){
          for(let j=0;j<5;j++){
            const breadth=w*(.2+.14*(2-Math.abs(j-2)));
            f(j%2?gold:red,0,6+j*4,r+.4,breadth,3.6,.55);
          }
          f(white,0,24,r+.4,w,.55,.6);
        }
      }
    }},
  N.site("barnabas","Stadion Barnabas Youwe",140.523671,-2.572085,0.16,191,130,17,302,k=>{
    N.stadium(k,191,130,17,N.sea,0.47,true);
  },49)
];
