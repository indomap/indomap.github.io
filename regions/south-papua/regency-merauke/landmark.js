import * as N from '../../eastern-sites.js';
import { red } from '../../province-kit.js';
import { church } from '../../eastern-architecture.js';

export const sites=[
  {id:'xaveriusMerauke',name:'Katedral Santo Fransiskus Xaverius Merauke',lon:140.3905365,lat:-8.4865700,h:24,zoom:90,pitch:26,angle:-1.20428,
    outline:[[-20.5,-27.5,20.5,-27.5,20.5,27.5,-20.5,27.5]],draw:k=>{
      church(k,19,43,23,red,0xe6ce9f);
    }},
  N.site("katalpal","Stadion Katalpal",140.433658,-8.526786,1.5,220,160,22,348,k=>{
    N.stadium(k,220,160,22,N.red,0.68,true);
  },49),
  N.site("aqshaMerauke","Masjid Raya Al-Aqsha Merauke",140.400599,-8.493841,0.96,41,41,31,73,k=>{
    N.mosque(k,41,31,N.green,N.gold,2);
  },32),
  N.site("sota","Tugu Perbatasan Sota",141.019124,-8.42852,1.37,13,11,8,21,k=>{
    N.plinth(k,7,2,N.slate);
    for(let i=0;i<4;i++)k.box(i%2?N.red:N.white,0,2.75+i*1.5,0,2,1.5,2);
    k.box(N.slate,0,4,1,1.5,1,.2);
  },32),
  N.site("kristusMerauke","Patung Kristus Raja Merauke",140.414273,-8.517718,0,18,18,17,40,k=>{
    N.plinth(k,12,5,N.stone);
    k.shape(N.cone,N.white,0,10,0,5,10,5);
    k.shape(N.globe,N.white,0,15.8,0,2.2,2.4,2.2);
    for(const s of N.sides){
      k.beam(N.white,[0,13,0],[s*5,14,1],.88);
      k.beam(N.white,[5*s,14,1],[6*s,15,1.7],.46);
    }
  },32)
];
