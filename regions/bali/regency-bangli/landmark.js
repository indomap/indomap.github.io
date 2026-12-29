import { temple, museum } from '../architecture.js';
import { village } from '../precincts.js';

export const sites=[
  {id:'ulunBatur',name:'Pura Ulun Danu Batur',lon:115.336061,lat:-8.254632,w:62,d:74,h:26,draw:temple(60,72,11,7),alias:["Kintamani"]},
  {id:'puraKehen',name:'Pura Kehen',lon:115.360056,lat:-8.441921,w:44,d:56,h:26,draw:temple(42,54,11,5)},
  {id:'penglipuran',name:'Desa Wisata Penglipuran',lon:115.359761,lat:-8.422388,w:48,d:84,h:11,draw:village,alias:["Panglipuran"]},
  {id:'museumBatur',name:'Museum Geopark Batur',lon:115.364470,lat:-8.283878,w:52,d:40,h:13,draw:museum,alias:["Museum Gunung Batur"]}
];
