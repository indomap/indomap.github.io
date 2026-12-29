import { site, wood, red, sides, hall, gonjong, palace } from '../../sumatra-architecture.js';

export const sites=[
  site("pagaruyung","Istano Basa Pagaruyung",100.621445,-0.471312,-0.84,68,34,32,104,k=>{
    palace(k,58,20,4);
    hall(k,0,0,24,12,8,7,wood,null,9);
    for(const s of sides)gonjong(k,s*6,0,15,18,17,9);
    hall(k,0,0,11,8,15,6,wood,null,5);
    gonjong(k,0,0,21,17,13,9);
    gonjong(k,0,13,8,12,10,6,red);
  },32)
];
