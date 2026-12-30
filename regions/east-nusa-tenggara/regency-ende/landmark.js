import * as N from '../../nusa-architecture.js';
import { ridgeTrail } from '../ridge-trail.js';
export const sites=[
  {id:'ntDanauKelimutu',name:'Danau Kelimutu',lon:121.8122207,lat:-8.7644444,h:5,zoom:1480,bearing:194,pitch:36,
    outline:[[-9,-9,9,-9,9,9,-9,9]],draw:k=>ridgeTrail(k,[[0, 0], [-15, 35], [-17, 61], [12, 108], [9, 207], [32, 312]],true)},
  N.site("tenunEnde","Museum Tenun Ikat Ende",121.643628,-8.842516,-1.26,14,11,8,22,k=>{
    N.gallery(k,14,11,5.1,N.sand,N.palm,3);
  },30),
  N.site("marilonga","Stadion Marilonga",121.677057,-8.836583,0.99,159,145,16,251,k=>{
    N.stadium(k,158,139,16,N.sea,.56,false);
  },30)
];
