import * as N from '../../nusa-architecture.js';
import { seaTemple } from './tanah-lot.js';
import { lakeTemple, hero } from '../precincts.js';
import { temple, museum } from '../architecture.js';

export const sites=[
  {id:'tanahLot',name:'Pura Tanah Lot',lon:115.086878,lat:-8.621226,w:52,d:65,h:23,angle:3.78,zoom:60,pitch:21,bearing:220,draw:seaTemple,alias:["Tanah Lot Temple"]},
  {id:'ulunBeratan',name:'Pura Ulun Danu Beratan',lon:115.166625,lat:-8.275177,w:72,d:78,h:28,zoom:90,pitch:16,bearing:94,pad:42,draw:lakeTemple,alias:["Bedugul","Ulun Danu Bratan"]},
  {id:'batukaru',name:'Pura Luhur Batukaru',lon:115.102751,lat:-8.372646,w:46,d:54,h:20,draw:temple(44,52,7,5)},
  {id:'margarana',name:'Monumen Puputan Margarana',lon:115.163798,lat:-8.465008,w:34,d:34,h:20,draw:hero,alias:["Taman Pujaan Bangsa Margarana"]},
  {id:'subakBali',name:'Museum Subak',lon:115.138119,lat:-8.545289,w:52,d:40,h:13,draw:museum},
  N.site("alasKedaton","Pura Alas Kedaton",115.155462,-8.529521,0,56,48,13,88,k=>{
    for(const s of N.sides){
      N.terrace(k,0,s*20,54,6,2);
      N.terrace(k,s*24,0,6,35,2);
      N.gate(k,0,s*20,13,4,N.slate);
      for(const t of N.sides)for(let j=0;j<7;j++)k.box(N.brick,s*24,2+j*1.25,t*(4-j*.2),3,1.25,3-j*.35);
      N.bale(k,s*13,0,12,9,0,N.thatch);
    }
    N.meru(k,0,-11,3);
  },30)
];
