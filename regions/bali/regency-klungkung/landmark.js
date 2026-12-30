import * as N from '../../nusa-architecture.js';
import { justice, hero, batCave } from '../precincts.js';
import { temple, grotto } from '../architecture.js';
import { port } from '../transport.js';

import { kelingking, diamond, broken } from '../coastal-sites.js';
export const sites=[
  {id:'baliPantaiKelingking',name:'Pantai Kelingking',lon:115.473132,lat:-8.751264,w:490,d:510,h:13,draw:kelingking,zoom:505,bearing:211,pitch:39,alias:['Kelingking Beach']},
  {id:'baliDiamondBeach',name:'Diamond Beach',lon:115.62133,lat:-8.775456,w:330,d:340,h:34,draw:diamond,zoom:340,bearing:62,pitch:33,alias:['Pantai Diamond']},
  {id:'pasihUug',name:'Broken Beach',lon:115.45088,lat:-8.7329,w:146,d:175,h:4,draw:broken,zoom:224,bearing:12,pitch:31,alias:['Pasih Uug']},

  {id:'giriPutri',name:'Pura Goa Giri Putri',lon:115.586064,lat:-8.708808,w:34,d:28,h:14,draw:grotto},
  {id:'kerthaGosa',name:'Taman Kertha Gosa',lon:115.403336,lat:-8.535571,w:60,d:48,h:15,draw:justice,alias:["Kerta Gosa","Bale Kambang"]},
  {id:'puputanKlungkung',name:'Monumen Puputan Klungkung',lon:115.403459,lat:-8.534854,w:38,d:38,h:22,draw:hero},
  {id:'goaLawah',name:'Pura Goa Lawah',lon:115.468969,lat:-8.551522,w:40,d:40,h:18,draw:batCave,alias:["Bat Cave Temple"]},
  {id:'dalemPed',name:'Pura Dalem Ped',lon:115.439320,lat:-8.690185,w:46,d:48,h:19,draw:temple(44,46,7),alias:["Pura Penataran Ped"]},
  {id:'pelabuhanSampalan',name:'Pelabuhan Sampalan',lon:115.553808,lat:-8.672696,w:80,d:82,h:14,draw:port('ferry'),alias:["Nusa Penida"],angle:3.14,kind:'transit'},
  {id:'pelabuhanKusamba',name:'Pelabuhan Kusamba',lon:115.456390,lat:-8.561702,w:64,d:84,h:16,draw:port('fast'),kind:'transit'},
  N.site("gunarsa","Museum Seni Lukis Klasik Bali Nyoman Gunarsa",115.38689,-8.551864,-0.14,48,36,14,76,k=>{
    N.hall(k,0,-7,39,14,0,9,N.brick,N.tile,9);
    for(const s of N.sides)N.bale(k,s*15,7,10,9);
    N.gate(k,0,14,14);
  },30)
];
