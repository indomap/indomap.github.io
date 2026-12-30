import * as N from '../../nusa-architecture.js';
import { airport } from '../transport.js';
import { garuda, plazaWisnu, plazaGaruda } from '../gwk.js';
import { memorial } from '../sculpture.js';
import { pandawa } from './pandawa.js';
import { temple, museum } from '../architecture.js';

import { uluwatu, melasti } from '../coastal-sites.js';
export const sites=[
  {id:'baliPantaiMelasti',name:'Pantai Melasti',lon:115.162935,lat:-8.848282,w:800,d:300,h:31,draw:melasti,zoom:310,bearing:18,pitch:30,alias:['Melasti Beach']},

  {id:'baliPantaiPandawa',name:'Pantai Pandawa',lon:115.185,lat:-8.845,w:810,d:490,h:44,draw:pandawa,alias:['Pandawa Beach','Pantai Kutuh'],zoom:237,pitch:22,bearing:47,kind:'park'},
  {id:'ngurahRai',name:'Bandara Internasional I Gusti Ngurah Rai',lon:115.1658,lat:-8.7441,w:860,d:104,h:56,draw:airport,alias:["DPS","Bandara Denpasar","Ngurah Rai International Airport"],angle:.04,zoom:1240,kind:'transit'},
  {id:'gwkBali',name:'Garuda Wisnu Kencana',lon:115.166652,lat:-8.814161,w:90,d:70,h:124,draw:garuda,alias:["GWK","GWK Cultural Park"],angle:Math.PI,zoom:181,pitch:10,bearing:196},
  {id:'plazaWisnu',name:'Patung Wisnu · Plaza Wisnu',lon:115.168219,lat:-8.809809,w:18,d:14,h:24.1,draw:plazaWisnu,alias:['Plaza Vishnu','GWK Wisnu'],zoom:34,pitch:15,bearing:32},
  {id:'plazaGaruda',name:'Patung Garuda · Plaza Garuda',lon:115.168294,lat:-8.810227,w:46,d:54,h:18,angle:-Math.PI/2,draw:plazaGaruda,alias:['Kepala Garuda','GWK Garuda'],zoom:36,pitch:17,bearing:-97},
  {id:'puraUluwatu',name:'Pura Luhur Uluwatu',lon:115.084341,lat:-8.829369,w:390,d:500,h:14,draw:uluwatu,zoom:177,bearing:238,pitch:26,alias:["Uluwatu Temple"]},
  {id:'tamanAyun',name:'Pura Taman Ayun',lon:115.172494,lat:-8.541852,w:64,d:76,h:26,draw:temple(62,74,11,9),alias:["Mengwi"]},
  {id:'bomBali',name:'Monumen Ground Zero Bali',lon:115.174490,lat:-8.717319,w:16,d:13,h:10,draw:memorial,alias:["Monumen Bom Bali"]},
  {id:'petitenget',name:'Pura Petitenget',lon:115.152673,lat:-8.682088,w:38,d:40,h:17,draw:temple(36,38,5)},
  {id:'pasifikaBali',name:'Museum Pasifika',lon:115.230757,lat:-8.799901,w:54,d:42,h:13,draw:museum,alias:["Nusa Dua"]},
  N.site("ogohMengwi","Museum Ogoh-Ogoh Bali",115.170619,-8.543737,0.0,43,17,10,68,k=>{
    N.gallery(k,42,16,6,N.brick,N.tile,9);
    N.gate(k,-12,7,8);
  },30),
  N.site("ibnuBatutah","Masjid Agung Ibnu Batutah",115.213398,-8.800367,-0.47,39,39,26,62,k=>{
    N.mosque(k,38,26,N.gold,N.green,2);
  },30)
];
