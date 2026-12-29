import { port } from '../transport.js';
import { museum, temple } from '../architecture.js';

export const sites=[
  {id:'pelabuhanGilimanuk',name:'Pelabuhan Gilimanuk',lon:114.437397,lat:-8.161998,w:80,d:82,h:14,draw:port('ferry'),alias:["Terminal Feri Gilimanuk"],angle:-2.4,kind:'transit'},
  {id:'museumGilimanuk',name:'Museum Manusia Purba Gilimanuk',lon:114.440353,lat:-8.167027,w:52,d:40,h:13,draw:museum},
  {id:'rambutSiwi',name:'Pura Rambut Siwi',lon:114.766123,lat:-8.403093,w:42,d:48,h:19,draw:temple(40,46,7)},
  {id:'jagatJembrana',name:'Pura Jagatnatha Jembrana',lon:114.638826,lat:-8.357663,w:36,d:42,h:20,draw:temple(34,40,7)}
];
