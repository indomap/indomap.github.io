import * as N from '../../nusa-architecture.js';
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
  {id:'baliSafari',name:'Bali Safari & Marine Park',lon:115.343887,lat:-8.580501,w:60,d:38,h:16,draw:safari,alias:["Taman Safari Bali"]},
  N.site("diptaGianyar","Stadion Kapten I Wayan Dipta",115.306509,-8.546858,1.54,237,170,30,374,k=>{
    N.stadium(k,232,166,30,N.red,.72,true);
  },50),
  N.site("blancoUbud","Museum Blanco Renaissance",115.253963,-8.504865,0,38,30,16,60,k=>{
    N.terrace(k,0,-3,34,17,2);
    for(const s of N.sides)N.hall(k,s*11,-3,9,13,2,6,N.white,N.tile,3);
    N.hall(k,0,-3,12,14,2,9,N.white,N.tile,3);
    N.stairs(k,0,4,8,2,8);
    N.gate(k,0,12,10,4,N.gold);
    N.circle(k,N.gold,15,2,1);
  },30),
  N.site("rudanaUbud","Museum Rudana",115.271541,-8.529405,0,36,26,17,57,k=>{
    for(let i=0;i<3;i++)N.hall(k,0,-3,31-i*2,14,4*i,4,N.brick,i===2?N.tile:null,7);
    N.gate(k,0,10,9);
  },30),
  N.site("gedongArca","Museum Gedong Arca",115.293056,-8.519321,1.42,96,43,11,152,k=>{
    N.court(k,92,39);
    for(const x of [-34,-17,0,17,34])N.bale(k,x,-9,13,8);
    for(const x of [-28,28])N.bale(k,x,9,20,9);
    N.gate(k,0,19,11);
  },30),
  N.site("istanaTampaksiring","Istana Tampaksiring",115.313041,-8.413968,1.18,69,68,14,109,k=>{
    N.hall(k,-8,-15,43,17,1,7,N.white,N.tile,10);
    N.hall(k,17,13,19,28,1,7,N.white,N.tile,5);
    N.bale(k,0,2,10,7);
    N.stairs(k,-9,-6,9,1,5);
  },30)
];
