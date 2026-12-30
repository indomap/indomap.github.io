import * as N from '../../nusa-architecture.js';
import { ridgeTrail } from '../ridge-trail.js';
export const sites=[
  {id:'ntPulauPadar',name:'Pulau Padar',lon:119.555788,lat:-8.677389,h:5,zoom:1950,bearing:345,pitch:27,
    outline:[[-9,-9,9,-9,9,9,-9,9]],draw:k=>ridgeTrail(k,[[0, 0], [-3, 7], [-49, -18], [-69, -4], [-67, 20], [-57, 37], [10, 72], [30, 139], [58, 177], [72, 182], [70, 231], [90, 274], [100, 329], [121, 378], [135, 387], [139, 404], [157, 424], [169, 471], [176, 501], [156, 559], [180, 611], [200, 694], [239, 742], [243, 767]],false)},
  N.site("katedralBajo","Katedral Roh Kudus Labuan Bajo",119.887834,-8.497609,-2.901,30,68,33,107,k=>{
    N.church(k,27,59,33,N.white,N.slate,false);
  },30)
];
