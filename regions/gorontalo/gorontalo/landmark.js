import { green } from '../../province-kit.js';
import { prayerHall, stiltHouse } from '../../sulawesi.js';

export const sites=[
  {id:'otanaha',name:'Benteng Otanaha',lon:123.00835,lat:0.548601,h:7,zoom:97,pitch:33,
    outline:[[-39,-31,39,-31,39,31,-39,31]],draw:k=>{
      for(const [x,z,r] of [[-20,-11,14],[15,-12,12],[4,15,11]]){
        for(let j=1;j<24;j++){
          const a=j*Math.PI/12,h=5+Math.sin(j*4);
          const f=k.frame(x+r*Math.sin(a),z+r*Math.cos(a),a);
          f(0x867b67,0,h/2,0,r*.31,h,2.6);
          f(0xad9877,0,h,0,r*.31,.4,2.8);
          if(k.detail)for(let i=1;i<5;i++)f(0x665743,0,i,0,r*.29,.1,2.7);
        }
      }
    }},
  {id:'dulohupa',name:'Rumah Adat Dulohupa',lon:123.056117,lat:0.553212,h:11,zoom:69,pitch:33,angle:-0.16,
    outline:[[-23,-12,23,-12,23,12,-23,12]],draw:k=>stiltHouse(k,40,14,1,0x935232)},
  {id:'baiturrahimGorontalo',name:'Masjid Agung Baiturrahim Gorontalo',lon:123.060309,lat:0.537908,h:38,zoom:115,pitch:33,angle:-0.26,
    outline:[[-25,-34,25,-34,25,34,-25,34]],draw:k=>prayerHall(k,green,35,51,38)}
];
