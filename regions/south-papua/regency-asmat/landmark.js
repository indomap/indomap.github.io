import * as N from '../../eastern-sites.js';
import { wood, red } from '../../province-kit.js';
import { gallery } from '../../eastern-architecture.js';

export const sites=[
  {id:'museumAsmat',name:'Museum Kebudayaan dan Kemajuan Asmat',lon:138.1340109,lat:-5.5403427,h:13,zoom:75,pitch:32,
    outline:[[-23,-23,23,-23,23,23,-23,23]],draw:k=>{
      gallery(k,-8,-6,25,10,-.78,wood);
      gallery(k,9,2,18,10,.14,wood);
      gallery(k,0,10,10,17,0,red);
      for(let j=0;j<7;j++)k.box(wood,0,.16*(j+1),22-j*.55,4,.32*(j+1),.6);
    }},
  N.site("agats","Pelabuhan Agats",138.138234,-5.522402,0,89,32,12,141,k=>{
    N.pier(k,89,32,N.red,false);
  },41)
];
