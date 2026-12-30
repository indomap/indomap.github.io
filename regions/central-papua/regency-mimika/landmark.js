import * as N from '../../eastern-sites.js';
import { church, cream } from '../../eastern-architecture.js';

export const sites=[
  {id:'tigaRajaTimika',name:'Katedral Tiga Raja Timika',lon:136.8902763,lat:-4.5430651,h:30,zoom:99,pitch:32,
    outline:[[-30,-32.5,30,-32.5,30,32.5,-30,32.5]],draw:k=>{
      church(k,23,49,29,0xa44534,cream);
    }},
  N.site("baiturTimika","Masjid Baitur Rahim Timika",136.865829,-4.393912,1.22,48,48,32,76,k=>{
    N.mosque(k,48,32,N.green,N.gold,1);
  },32)
];
