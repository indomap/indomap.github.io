import {pitch,bend} from '../../pitch.js';
import * as N from '../../eastern-sites.js';
import { white, wood, red, slate, green, roof, poles } from '../../province-kit.js';
import { wall, stone, cream } from '../../eastern-architecture.js';

export const sites=[
  {id:'kastela',name:'Benteng Kastela',lon:127.31342,lat:.76122,h:9,zoom:86,pitch:44,angle:0,
    outline:[[-28,-19,28,-19,28,19,-28,19]],draw:k=>{
      for(const s of [-1,1]){
        k.box(0xc7b69c,0,s<0?.15:.16,0,s<0?49:3,.3,s<0?3:35);
        for(let i=-6;i<=6;i++){
          if(s>0&&Math.abs(i)<2)continue;
          const h=2.3+Math.cos(i*2+s);
          k.box(stone,i*4,h/2,s*16,4,h,2.6);
          if(k.detail)for(let j=-2;j<=2;j++){
            const x=i*4+j*.78,rough=Math.cos(x*37);
            k.box(rough<0?0x696254:0x8c806a,x,h,s*16,.84,.62+.4*rough,2.66);
            for(let r=0;r<h-.3;r+=.54){
              const tone=Math.sin(x*6+r*3);
              k.box(tone>0?0x746857:0x948c75,x+.1*tone,r+.26,s*17.29,.75,.49,.25+.12*tone);
            }
          }
        }
        k.box(stone,s*25,1.4,0,3,2.8,30);
        k.box(stone,s*10,1,-8,2,2,13);
        k.tree(s*18,8,7);
        for(let i=-4;i<=4;i++)k.box(i%2?0x807466:0x675e54,s*25,2.8,i*3.3,3.1,.6+.4*Math.sin(i),3.3);
      }
      for(let i=0;i<4;i++)k.box(0x5c574e,0,i*.45+.25,-7,6-i,.5,6-i);
      k.box(cream,0,3.6,-7,1.7,4,1.7);
      k.shape(roof,red,0,6,-7,2.6,1.5,2.6);
    }},
  {id:'kedatonTernate',name:'Kedaton Sultan Ternate',lon:127.3840254,lat:0.8004433,h:17,zoom:70,pitch:27,angle:1.57080,
    outline:[[-21,-22,21,-22,21,22,-21,22]],draw:k=>{
      k.box(stone,0,2,0,32,4,23);
      k.box(white,0,7,-1,30,6,19);
      for(let i=-4;i<=4;i++){
        k.box(wood,i*3.6,7,10,.42,6,.42);
        k.box(green,i*3.4,7,8.55,1.7,3.8,.25);
      }
      k.shape(roof,0x58645c,0,12,0,36,4,26);
      k.shape(roof,0x58645c,0,14.75,-1,23,4.5,17);
      for(const s of [-1,1]){
        for(let i=0;i<12;i++)k.box(cream,s*(11-i*.65),.17*(i+1),14,1,.34*(i+1),4);
        k.beam(white,[s*11,1,16],[s*3,5,16],.2);
      }
      k.box(white,0,2,13,6,4,6);
      k.box(green,0,10,10,34,.6,1.1);
      for(const s of [-1,1]){
        k.box(white,9*s,5.5,10,12,.24,.5);
        for(let j=0;j<=12;j++)k.box(white,(3+j)*s,4.8,10,.16,1.6,.19);
      }
    }},
  {id:'oranjeTernate',name:'Benteng Oranje',lon:127.3868323,lat:0.7930651,h:13,zoom:260,pitch:48,
    outline:[[-71,-77,71,-77,71,77,-71,77]],draw:k=>{
      for(const s of [-1,1]){
        wall(k,s*54,-61,s*54,61,6,6);
        wall(k,-54,s*61,54,s*61,6,6);
        for(const t of [-1,1])k.box(stone,s*54,3.5,t*61,22,7,22,.785);
        k.building(s*36,0,14,78,7,white,red);
        k.building(0,s*43,45,14,7,cream,red);
        for(let i=-2;i<=2;i++)k.tree(21*s,i*15,7);
      }
      k.box(white,0,5,61,16,10,9);
      k.box(slate,0,3.5,66,6,7,.6);
      poles(k,0,0,12);
    }},
  N.site("kalamata","Benteng Kalamata",127.3730657,0.76228,0,60,58,6,95,k=>{
    N.rampart(k,[
      [-26,12],[-27,27],[-11,24],[-11,21],[1,21],[2,24],[28,24],
      [15,3],[12,3],[7,-8],[11,-13],[10,-27],[6,-25],[-1,-19],
      [-2,-18],[-13,-6],[-18,-8],[-28,-9],[-24,-1],[-18,2],[-22,13],
      [-26,12]
    ],4.4,3);
    N.circle(k,N.stone,.6,4,1.2);
  },51),
  {...N.site("kieRaha","Stadion Gelora Kie Raha",127.382175,0.786002,1.49,190,127,18,266,k=>{
    pitch(k,0xc4b7a0,43,35);
    for(const s of N.sides){
      for(const t of N.sides){
        k.box(N.ink,s*72,8,t*51,.75,16,.75);
        k.box(N.slate,s*72,16,t*51,6,3,.8);
        for(let j=-2;j<=2;j++)k.box(N.white,s*72+j,16,t*50.5,.82,2.4,.25);
      }
      for(let i=0;i<12;i++){
        const h=1+i*.66,r=43+i*1.28,c=i===5||i===6?N.white:0x972324;
        k.box(c,0,h/2,s*(r+.64),70,h,1.3);
        if(i<7||s>0)bend(k,s,35,r,r+1.3,h,c);
        for(let j=-2;j<=2;j++)k.box(N.stone,j*14,h+.04,s*(r+.64),1.2,.1,1.3);
      }
      k.box(N.white,0,4,s*59,70,8,2);
      k.box(N.red,0,6,s*60,70,1.2,.4);
      k.box(N.red,s*10,1.9,38,11,.42,3);
    }
    N.hall(k,0,56,69,10,1,10,N.white,null,13);
    for(let j=-6;j<=6;j++){
      k.box(N.slate,j*6,8,58,.5,16,.5);
      k.beam(N.slate,[j*6,12,58],[j*6,16,39],.22);
      k.box(0x863835,j*6,16.4,49,6,.65,22);
    }
    for(const s of N.sides)k.box(N.slate,89,5,s*6,.6,10,.6);
    k.box(N.ink,89,10,0,2,6,16);
    k.text('GELORA KIE RAHA',0,8,61.2,32);
  },44),bearing:-74,keep:(x,z)=>Math.abs(x)<54&&z<-63&&z>-72},
  N.site("yaniTernate","Pelabuhan Ahmad Yani Ternate",127.388347,0.780099,0,120,46,23,190,k=>{
    N.pier(k,120,46,N.sea,true);
  },41)
];
