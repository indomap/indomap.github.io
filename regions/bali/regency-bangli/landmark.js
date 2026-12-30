import * as N from '../../nusa-architecture.js';
import { temple, museum } from '../architecture.js';
import { village } from '../precincts.js';

export const sites=[
  {id:'ulunBatur',name:'Pura Ulun Danu Batur',lon:115.336061,lat:-8.254632,w:62,d:74,h:26,draw:temple(60,72,11,7),alias:["Kintamani"]},
  {id:'puraKehen',name:'Pura Kehen',lon:115.360056,lat:-8.441921,w:44,d:56,h:26,draw:temple(42,54,11,5)},
  {id:'penglipuran',name:'Desa Wisata Penglipuran',lon:115.359761,lat:-8.422388,w:48,d:84,h:11,draw:village,alias:["Panglipuran"]},
  {id:'museumBatur',name:'Museum Geopark Batur',lon:115.364470,lat:-8.283878,w:52,d:40,h:13,draw:museum,alias:["Museum Gunung Batur"]},
  N.site("penulisan","Pura Puncak Penulisan",115.327165,-8.208097,0.1,50,96,24,152,k=>{
    for(let i=0;i<7;i++){
      N.terrace(k,0,-i*4,46-i*2,86-i*8,1.8+i*1.7);
      for(let j=0;j<5;j++)k.box(N.white,0,1.8+i*1.7-j*.34,43-i*8+j*.65,6,.37,.7);
    }
    N.meru(k,0,-28,3,12);
    for(const s of N.sides)N.bale(k,s*12,-18,8,7,12);
    N.gate(k,0,16,11);
  },42)
];
