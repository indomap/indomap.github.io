import * as K from '../../borneo-kit.js';
import { arcade,cupola,minaret,green,gold } from '../../kalimantan.js';

function istiqomah(k){
  arcade(k,75,43,13,green);
  cupola(k,0,0,14,28,14,green);
  for(const s of [-1,1]){
    minaret(k,s*35,21,36,green,5);
    for(const t of [-1,1])cupola(k,s*25,t*12,14,10,5,gold);
  }
}
export const sites=[
  {id:'istiqomahBulungan',name:'Masjid Agung Istiqomah Tanjung Selor',lon:117.365252,lat:2.844232,angle:1.215,h:37,zoom:141,draw:istiqomah,
    outline:[[-42,-25,42,-25,42,26,-42,26]]},
  K.site("museumBulungan","Museum Kesultanan Bulungan",117.357152,2.831936,-2.922,27,15,12,48,k=>{
    K.stilt(k,0,0,25,12,5,K.yellow,K.iron);
    K.tier(k,0,5,7,11,9,5,K.iron,K.yellow);
    K.stairs(k,0,8,5,2,7);
  },30)
];
