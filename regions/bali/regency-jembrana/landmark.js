import * as N from '../../nusa-architecture.js';
import { port } from '../transport.js';
import { museum, temple } from '../architecture.js';

export const sites=[
  {id:'pelabuhanGilimanuk',name:'Pelabuhan Gilimanuk',lon:114.437397,lat:-8.161998,w:80,d:82,h:14,draw:port('ferry'),alias:["Terminal Feri Gilimanuk"],angle:-2.4,kind:'transit'},
  {id:'museumGilimanuk',name:'Museum Manusia Purba Gilimanuk',lon:114.440353,lat:-8.167027,w:52,d:40,h:13,draw:museum},
  {id:'rambutSiwi',name:'Pura Rambut Siwi',lon:114.766123,lat:-8.403093,w:42,d:48,h:19,draw:temple(40,46,7)},
  {id:'jagatJembrana',name:'Pura Jagatnatha Jembrana',lon:114.638826,lat:-8.357663,w:36,d:42,h:20,draw:temple(34,40,7)},
  N.site("kesenianJembrana","Gedung Kesenian Dr. Ir. Soekarno",114.636134,-8.359806,-0.3,82,24,19,130,k=>{
    for(const s of N.sides)N.hall(k,s*27,0,24,15,1,7,N.brick,N.tile,6);
    N.hall(k,0,-1,29,20,1,12,N.cream,N.tile,5);
    N.stairs(k,0,9,19,1,6);
  },30)
];
