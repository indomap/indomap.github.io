import { circle, slate, wood, white, red, gold, poles } from '../../province-kit.js';
import { mosque } from './kubah.js';

export const sites=[
  {id:'fortRotterdam',name:'Benteng Rotterdam',lon:119.405634,lat:-5.133938,h:17,zoom:255,pitch:46,
    outline:[[-79,-113,-44,-98,-45,-86,36,-70,39,-89,84,-96,74,-50,56,-48,66,57,82,55,95,97,50,90,-11,95,-54,113,-60,18,-75,19,-95,4,-78,-16,-63,-18]],draw:k=>{
      const walls=[[-79,-113],[-44,-98],[-45,-86],[36,-70],[39,-89],[84,-96],[74,-50],[56,-48],[66,57],[82,55],[95,97],[50,90],[-11,95],[-54,113],[-60,18],[-75,19],[-95,4],[-78,-16],[-63,-18]];
      for(let i=0;i<walls.length;i++){
        const [x,z]=walls[i],[u,v]=walls[(i+1)%walls.length],a=Math.atan2(z-v,u-x);
        const f=k.frame((x+u)/2,(z+v)/2,a),w=Math.hypot(u-x,v-z);
        f(0x716654,0,3,0,w+4,6,6);f(0xb5a17b,0,6,0,w+4,.7,6.5);
      }
      k.box(0xb9b17d,0,.12,0,105,.24,136);
      for(const s of [-1,1]){
        for(const t of [-1,1]){
          k.building(s*40,t*26,14,42,9,white,red);
          k.building(t*21,s*56,36,13,8,white,red);
        }
        for(let i=-2;i<=2;i++)k.tree(s*24,i*19,8);
      }
      k.building(0,-18,22,14,10,white,red);
      poles(k,0,14,16);
    }},
  {id:'mandalaMakassar',name:'Monumen Mandala',lon:119.41362,lat:-5.137699,h:75,zoom:134,pitch:22,
    outline:[[-23,-23,23,-23,23,23,-23,23]],draw:k=>{
      circle(k,slate,1,42,2);
      for(let i=0;i<3;i++){
        const a=i*Math.PI*2/3,x=Math.sin(a),z=Math.cos(a);
        k.beam(white,[13*x,2,13*z],[1.2*x,66,1.2*z],3.5);
        k.beam(red,[16*x,3,16*z],[11*x,22,11*z],1.4);
        k.beam(gold,[14*x,3,14*z],[10*x,16,10*z],1);
      }
      for(let j=0;j<6;j++)circle(k,j%2?slate:white,52+j,14-j,1.1);
      circle(k,white,65,1,18);
      k.box(red,2,73,0,4,1.5,.2);k.box(white,2,71.5,0,4,1.5,.2);
    }},
  {id:'losariMakassar',name:'Anjungan Pantai Losari',lon:119.407659,lat:-5.143405,h:21,zoom:168,pitch:46,
    outline:[[-5,-83,53,74,37,83,-8,73,-43,51,-53,38,-43,-26,-20,-56,-28,-74]],draw:k=>{
      circle(k,0xdba976,.45,76,1,-3,14);
      circle(k,white,1,58,.3,-3,14);
      circle(k,0xce7954,1.2,50,.3,-3,14);
      k.box(slate,-7,2,30,53,2,3);
      k.text('PANTAI LOSARI',-7,6,32,48,0, '#ae3529');
      for(let j=-3;j<=3;j++)k.tree(16+j*5,j*15,8);
      k.beam(wood,[-13,1,-15],[-13,20,-15],.32);
      for(const s of [-1,1]){
        for(let i=0;i<10;i++)k.box(s===1?gold:red,-13+s*(1+i*.34),18-i,-15,.6+i*.7,.98,.37);
      }
    }},
  {id:'kubahMakassar',name:'Masjid 99 Kubah',lon:119.404045,lat:-5.143772,h:36,zoom:126,pitch:24,bearing:11,
    outline:[[-43,-43,43,-43,43,43,-43,43]],draw:mosque}
];
