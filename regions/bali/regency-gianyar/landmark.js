import { palace, temple, grotto } from '../architecture.js';
import { baths, cliff, zoo, safari } from '../precincts.js';

export const sites=[
  {id:'puriLukisan',name:'Museum Puri Lukisan',lon:115.260358,lat:-8.505113,w:52,d:40,h:12,draw:palace(50,38,true)},
  {id:'puriUbud',name:'Puri Saren Agung Ubud',lon:115.262707,lat:-8.506721,w:52,d:56,h:14,draw:palace(50,54),alias:["Ubud Palace","Puri Ubud"]},
  {id:'saraswatiUbud',name:'Pura Taman Saraswati',lon:115.261522,lat:-8.505856,w:46,d:56,h:14,draw:palace(44,54,true),alias:["Ubud Water Palace","Lotus Temple"]},
  {id:'monkeyUbud',name:'Pura Dalem Agung Padangtegal',lon:115.258459,lat:-8.518844,w:38,d:46,h:19,draw:temple(36,44,7),alias:["Monkey Forest Ubud","Wenara Wana"]},
  {id:'tirtaEmpul',name:'Pura Tirta Empul',lon:115.316207,lat:-8.414364,w:66,d:52,h:14,draw:baths,alias:["Tampaksiring"]},
  {id:'goaGajah',name:'Goa Gajah',lon:115.287040,lat:-8.523406,w:32,d:24,h:14,draw:grotto,alias:["Elephant Cave"]},
  {id:'gunungKawi',name:'Candi Gunung Kawi',lon:115.312307,lat:-8.423051,w:54,d:20,h:16,draw:cliff,alias:["Tampaksiring"]},
  {id:'puraBatuan',name:'Pura Desa Batuan',lon:115.275974,lat:-8.581663,w:46,d:52,h:19,draw:temple(44,50,7,5)},
  {id:'baliZoo',name:'Bali Zoo',lon:115.264542,lat:-8.591269,w:44,d:28,h:13,draw:zoo,alias:["Kebun Binatang Bali"]},
  {id:'baliSafari',name:'Bali Safari & Marine Park',lon:115.343887,lat:-8.580501,w:60,d:38,h:16,draw:safari,alias:["Taman Safari Bali"]}
];
