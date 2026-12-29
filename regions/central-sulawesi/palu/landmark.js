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
    outline:[[-24,-25,24,-25,24,25,-24,25]],draw:k=>prayerHall(k,0x357b96,38,36,32)}
];
