import { wordmark } from '../../../src/models/state-companies/kit.js';
import * as S from '../../sulawesi-architecture.js';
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
  {id:'losariMakassar',name:'Anjungan Pantai Losari',lon:119.407659,lat:-5.143405,h:21,zoom:147,pitch:31,bearing:342,
    outline:[[-5,-83,53,74,37,83,-8,73,-43,51,-53,38,-43,-26,-20,-56,-28,-74]],draw:k=>{
      // Paved plaza, inlaid compass and stepped waterfront seating.
      for(const [width,y,c] of [[77,.45,slate],[75,.71,0xd6b699],[62,.84,white],[59,.96,0xb57651],[48,1.1,0xe9cfaa],[23,1.25,0xb35c43]])
        circle(k,c,y,width,y<.5?1:.32,-5,12);
      for(let j=0;j<24;j++){
        const a=j*Math.PI/12,s=Math.sin(a),c=Math.cos(a);
        const f=k.frame(-5+33*s,12+33*c,a);
        f(white,0,1.31,-16,.48,.12,29);
        if(s<-.22){
          for(let l=0;l<3;l++)f(l%2?0x935341:0xc98660,0,1.2+l*.26,l*1.4,9.8,.54,1.5);
          if(j%2)f(slate,0,4,3,.22,6,.22);
          if(j%2)f(white,0,7,3,.82,.65,.82);
        }
      }
      k.box(slate,-5,2,29,50,1.5,3);
      wordmark(k,'PANTAI LOSARI',-5,5.4,29,6.8);
      for(let j=-4;j<=4;j++){
        const x=15+j*4.8,z=j*14;
        k.tree(x,z,9);
        k.box(wood,x-3,1,z,1,1,5);
      }
      // Twin sails and spars of the pinisi.
      for(const [x,h] of [[-15,20],[-5,16]]){
        k.beam(wood,[x,1,-12],[x,h,-12],.38);
        for(let i=0;i<12;i++)k.box(x===-15?red:gold,x-1-i*.29,h-2-i*.84,-12,1+i*.58,.86,.32);
      }
      for(let j=-8;j<=8;j++)k.box(wood,j*1.5-12,3+j*j*.025,-12,1.6,2.2,3);
    }},
  {id:'kubahMakassar',name:'Masjid 99 Kubah',lon:119.404045,lat:-5.143772,h:36,zoom:146,pitch:28,bearing:42,
    outline:[[-58,-57,58,-57,58,57,-58,57]],draw:k=>{
      // The CPI forecourt stays inside the circular access road.
      circle(k,0xc8bca9,.24,115,.48);
      circle(k,0xe6d5ba,.52,103,.18);
      for(let i=0;i<32;i++){
        const a=i*Math.PI/16,s=Math.sin(a),c=Math.cos(a),f=k.frame(50*s,50*c,a);
        f(0x986749,0,.68,0,i%4?.6:5,.16,14);
        if(i%4){
          f(0x758d4b,0,.85,4,9,.56,5);
          if(i%2)k.tree(54*s,54*c,6);
        }else{
          for(const side of [-1,1]){
            f(slate,side*3.5,3,3,.26,5,.26);
            f(white,side*3.5,5.6,3,.8,.75,.8);
          }
        }
      }
      mosque(k);
    }},
  S.site("phinisiUnm","Menara Phinisi UNM",119.4349,-5.168487,-1.47,128,81,76,202,k=>{
    for(let i=0;i<3;i++)S.hall(k,0,0,105,51,i*4.5,4.5,S.white,null,22);
    for(let i=0;i<15;i++){
      const t=i/14,w=54-12*t,x=9*t*t,y=13.5+3.8*i;
      k.box(S.ink,x,y+1.9,0,w,3.8,24);
      k.box(S.white,x,y,0,w+1,.52,26);
      for(const s of S.sides){
        const bays=k.detail?15:8;
        for(let j=0;j<=bays;j++){
          const u=j/bays,ridge=3.5*Math.sin(Math.PI*(u+t*.6));
          if(k.detail)k.box(j%5===0?S.white:S.sea,x+w*(u-.5),y+1.9,s*12.1,.36,3.8,.31);
          k.box(S.white,x+w*(u-.5),y+ridge*.6+1.9,s*(13+ridge*.22),w/bays+.1,.55,1.4);
        }
        k.box(S.white,x+s*w/2,y+1.9,0,1,3.8,27);
      }
    }
    k.box(S.white,9,71,0,45,1,27);
    k.box(S.slate,8,73,0,24,4,16);
    S.stairs(k,0,25,35,2,8);
  },21),
  S.site("markazMakassar","Masjid Al-Markaz Al-Islami",119.42634,-5.13,1.26,112,76,65,177,k=>{
    S.arcade(k,86,62,14,S.green);
    S.tier(k,0,0,15,78,60,27,0x286d60,S.gold);
    S.tier(k,0,0,31,39,30,19,0x286d60,S.gold);
    S.minaret(k,50,26,65,S.green,7);
    for(const s of S.sides)for(let i=-4;i<=4;i++)k.box(S.cream,i*9,9,s*32,1,17,1);
  },30),
  S.site("rayaMakassar","Masjid Raya Makassar",119.419701,-5.130566,-0.38,64,60,68,161,k=>{
    S.hall(k,0,0,57,53,0,8,S.white,null,13);
    S.arcade(k,56,50,17,S.green);
    S.cupola(k,0,0,18,30,15,S.green);
    for(const s of S.sides)for(const t of S.sides)S.cupola(k,s*21,t*18,18,11,6,S.green);
    S.minaret(k,-30,27,68,S.green,6);
    S.minaret(k,30,27,35,S.green,4);
  },30),
  S.site("museumKotaMakassar","Museum Kota Makassar",119.408611,-5.13462,1.55,27,17,15,43,k=>{
    for(let i=0;i<2;i++)S.hall(k,0,0,25,14,i*5,5,S.white,i?0x843c30:null,7);
    k.box(S.white,0,6,7.5,8,12,2);
    for(let i=-1;i<=1;i++)k.box(S.ink,i*2.3,7,8.6,1.4,3,.22);
    S.gable(k,0,6,11,9,7,3,S.white,0x843c30);
    S.stairs(k,0,8,6,.9,4);
  },30),
  S.site("katedralMakassar","Gereja Katedral Makassar",119.409988,-5.136102,1.54,31,43,33,78,k=>{
    S.church(k,29,40,33,S.cream,S.red,false);
  },23)
];
