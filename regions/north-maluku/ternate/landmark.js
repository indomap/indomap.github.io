import * as N from '../../eastern-sites.js';
import { white, wood, red, slate, green, roof, poles } from '../../province-kit.js';
import { wall, stone, cream } from '../../eastern-architecture.js';

export const sites=[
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
  N.site("kieRaha","Stadion Gelora Kie Raha",127.382175,0.786002,1.49,190,127,18,300,k=>{
    N.stadium(k,190,127,18,N.red,0.62,true);
  },49),
  N.site("yaniTernate","Pelabuhan Ahmad Yani Ternate",127.388347,0.780099,0,120,46,23,190,k=>{
    N.pier(k,120,46,N.sea,true);
  },41)
];
