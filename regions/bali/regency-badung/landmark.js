import { airport } from '../transport.js';
import { garuda, memorial } from '../sculpture.js';
import { temple, museum } from '../architecture.js';

export const sites=[
  {id:'ngurahRai',name:'Bandara Internasional I Gusti Ngurah Rai',lon:115.1658,lat:-8.7441,w:860,d:104,h:56,draw:airport,alias:["DPS","Bandara Denpasar","Ngurah Rai International Airport"],angle:.04,zoom:1240,kind:'transit'},
  {id:'gwkBali',name:'Garuda Wisnu Kencana',lon:115.166652,lat:-8.814161,w:90,d:70,h:124,draw:garuda,alias:["GWK","GWK Cultural Park"],angle:0,zoom:184},
  {id:'puraUluwatu',name:'Pura Luhur Uluwatu',lon:115.084341,lat:-8.829369,w:28,d:40,h:16,draw:temple(27,38,5),alias:["Uluwatu Temple"]},
  {id:'tamanAyun',name:'Pura Taman Ayun',lon:115.172494,lat:-8.541852,w:64,d:76,h:26,draw:temple(62,74,11,9),alias:["Mengwi"]},
  {id:'bomBali',name:'Monumen Ground Zero Bali',lon:115.174490,lat:-8.717319,w:16,d:13,h:10,draw:memorial,alias:["Monumen Bom Bali"]},
  {id:'petitenget',name:'Pura Petitenget',lon:115.152673,lat:-8.682088,w:38,d:40,h:17,draw:temple(36,38,5)},
  {id:'pasifikaBali',name:'Museum Pasifika',lon:115.230757,lat:-8.799901,w:54,d:42,h:13,draw:museum,alias:["Nusa Dua"]}
];
