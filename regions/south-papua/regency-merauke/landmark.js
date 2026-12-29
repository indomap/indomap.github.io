import { red } from '../../province-kit.js';
import { church } from '../../eastern-architecture.js';

export const sites=[
  {id:'xaveriusMerauke',name:'Katedral Santo Fransiskus Xaverius Merauke',lon:140.3905365,lat:-8.4865700,h:24,zoom:90,pitch:26,angle:-1.20428,
    outline:[[-20.5,-27.5,20.5,-27.5,20.5,27.5,-20.5,27.5]],draw:k=>{
      church(k,19,43,23,red,0xe6ce9f);
    }}
];
