import * as S from '../../sulawesi-architecture.js';
import { wood, white, red, gold, roof, poles } from '../../province-kit.js';
import { prayerHall } from '../../sulawesi.js';

export const sites=[
  {id:'vatulemo',name:'Lapangan Vatulemo',lon:119.88937,lat:-0.900197,h:22,zoom:310,pitch:46,
    outline:[[-157,-46,-132,68,154,55,157,-4,146,-68,83,-56]],draw:k=>{
      k.box(0xbf9a75,0,.15,0,265,.3,90);
      k.box(0x83a455,0,.34,0,240,.25,76);
      for(const s of [-1,1]){
        for(let j=-10;j<=10;j++)k.tree(j*12,s*43,7);
        k.box(white,s*112,3,0,9,6,49);
        k.shape(roof,red,s*112,8,0,14,5,55);
      }
      poles(k,0,-32,21);
      k.text('VATULEMO',0,4,42,47);
    }},
  {id:'museumSulteng',name:'Museum Negeri Sulawesi Tengah',lon:119.853847,lat:-0.902134,h:16,zoom:92,pitch:33,angle:-0.31,
    outline:[[-28,-24,28,-24,28,24,-28,24]],draw:k=>{
      k.building(0,-5,47,23,7,white,red);
      k.box(wood,0,5,10,15,10,12);
      k.shape(roof,0x604337,0,12,11,21,8,20);
      for(let i=-2;i<=2;i++)k.box(gold,i*3,5,16,.65,10,.68);
      k.text('MUSEUM',0,8,16.5,12);
    }},
  {id:'baiturrahimPalu',name:'Masjid Raya Baiturrahim Palu',lon:119.87459,lat:-0.9015,h:32,zoom:97,pitch:33,
    outline:[[-24,-25,24,-25,24,25,-24,25]],draw:k=>prayerHall(k,0x357b96,38,36,32)},
  S.site("lalove","Jembatan Lalove",119.868696,-0.91208,0.264,186,12,29,294,k=>{
    S.crossing(k,184,10,100,5,'palu');
  },24),
  S.site("nosarara","Monumen Nosarara Nosabatutu",119.912362,-0.855447,-0.9,44,34,24,70,k=>{
    for(let i=0;i<3;i++){
      S.hall(k,0,0,22-i*3,17-i*2,i*5,5,S.cream,null,5);
      k.box(S.white,0,i*5+5,0,25-i*3,.6,20-i*2);
    }
    S.tier(k,0,0,15,19,16,7,S.red,S.gold);
    k.shape(S.cone,S.gold,0,22,0,1,4,1);
    for(const s of S.sides)k.box(S.wood,17+s*3,4,9,.6,8,.6);
    k.box(S.red,17,8,9,9,.7,1);
    k.shape(S.globe,S.gold,17,4.5,9,5,5,.65);
    k.shape(S.globe,S.bronze,17,4.5,9.35,1.4,1.4,.55);
  },32),
  S.site("gubernurSulteng","Kantor Gubernur Sulawesi Tengah",119.871235,-0.890822,-0.17,68,64,24,107,k=>{
    for(let i=0;i<3;i++)S.hall(k,0,-6,62,22,i*4.6,4.6,S.white,i===2?S.red:null,15);
    for(const s of S.sides)S.hall(k,s*25,9,12,25,0,10,S.cream,S.red,3);
    S.gable(k,0,9,14,23,24,9,S.cream,S.red);
    for(let i=-2;i<=2;i++)k.box(S.white,i*4,7,18,1,14,1);
    S.stairs(k,0,19,19,2,8);
  },30),
  S.site("museumGuma","Museum Senjata Tradisional Guma",119.871742,-0.897968,-0.57,9,15,9,24,k=>{
    S.stilt(k,0,0,7,10,3.5,S.wood,S.teak,1);
    S.gable(k,0,0,4.7,8,14,4,S.wood,S.red);
    S.stairs(k,0,6,2,1,4);
  },30)
];
