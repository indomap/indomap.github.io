import * as N from '../../nusa-architecture.js';
import { motherTemple, heaven, waterPalace } from '../precincts.js';
import { waterGarden } from '../architecture.js';
import { port } from '../transport.js';

export const sites=[
  {id:'besakih',name:'Pura Agung Besakih',lon:115.452265,lat:-8.373983,w:102,d:134,h:39,zoom:164,pitch:27,bearing:345,angle:-.45,draw:motherTemple,alias:["Pura Penataran Agung Besakih","Mother Temple"]},
  {id:'lempuyang',name:'Pura Penataran Agung Lempuyang',lon:115.630680,lat:-8.391338,w:34,d:36,h:18,draw:heaven,alias:["Gates of Heaven","Gerbang Surga"]},
  {id:'tirtaGangga',name:'Tirta Gangga',lon:115.586901,lat:-8.412379,w:78,d:68,h:14,zoom:94,pitch:36,draw:waterGarden,alias:["Taman Tirtagangga"]},
  {id:'tamanUjung',name:'Taman Ujung Soekasada',lon:115.630497,lat:-8.464546,w:110,d:68,h:15,draw:waterPalace,alias:["Taman Sukasada","Ujung Water Palace"]},
  {id:'pelabuhanPadangbai',name:'Pelabuhan Padangbai',lon:115.508934,lat:-8.533884,w:80,d:82,h:14,draw:port('ferry'),alias:["Padang Bai"],angle:.45,kind:'transit'},
  N.site("lontarBali","Museum Pustaka Lontar",115.612018,-8.421273,0,40,35,10,63,k=>{
    N.court(k,37,30);
    N.bale(k,0,-7,18,9,0,N.thatch);
    for(const s of N.sides)N.bale(k,s*12,4,8,8,0,N.thatch);
    N.gate(k,0,15,10);
  },30)
];
