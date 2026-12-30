import * as N from '../../nusa-architecture.js';
import { dolphin } from '../sculpture.js';
import { stupa } from '../precincts.js';
import { temple, museum, gate, stone } from '../architecture.js';

export const sites=[
  {id:'handaraGate',name:'Gerbang Handara',lon:115.158321,lat:-8.253066,w:32,d:20,h:17,draw:k=>gate(k,0,0,16,7,stone),alias:['Handara Gate']},
  {id:'lovinaDolphin',name:'Patung Lumba-Lumba Lovina',lon:115.024431,lat:-8.161186,w:10,d:10,h:7,draw:dolphin,alias:["Pantai Lovina"]},
  {id:'brahmaVihara',name:'Brahmavihara-Arama',lon:114.974145,lat:-8.211358,w:46,d:46,h:20,draw:stupa,alias:["Brahma Vihara Arama"]},
  {id:'pulaki',name:'Pura Agung Pulaki',lon:114.680437,lat:-8.145622,w:42,d:44,h:19,draw:temple(40,42,7)},
  {id:'museumBuleleng',name:'Museum Buleleng',lon:115.096781,lat:-8.124884,w:52,d:40,h:13,draw:museum},
  {id:'tamblingan',name:'Pura Ulun Danu Tamblingan',lon:115.091432,lat:-8.264172,w:40,d:46,h:23,draw:temple(38,44,9)},
  {id:'buyan',name:'Pura Ulun Danu Buyan',lon:115.142834,lat:-8.240829,w:36,d:42,h:19,draw:temple(34,40,7)},
  N.site("ponjokBatu","Pura Ponjok Batu",115.272263,-8.094345,2.95,60,38,15,95,k=>{
    N.terrace(k,0,0,56,33,2);
    for(const s of N.sides)N.bale(k,s*17,0,15,10,2,N.thatch);
    N.meru(k,0,-8,3,2);
    N.gate(k,0,14,12,4,N.slate);
  },30)
];
