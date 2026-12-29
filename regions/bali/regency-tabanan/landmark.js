import { seaTemple, lakeTemple, hero } from '../precincts.js';
import { temple, museum } from '../architecture.js';

export const sites=[
  {id:'tanahLot',name:'Pura Tanah Lot',lon:115.086878,lat:-8.621226,w:42,d:32,h:22,draw:seaTemple,alias:["Tanah Lot Temple"]},
  {id:'ulunBeratan',name:'Pura Ulun Danu Beratan',lon:115.166625,lat:-8.275177,w:28,d:26,h:28,draw:lakeTemple,alias:["Bedugul","Ulun Danu Bratan"]},
  {id:'batukaru',name:'Pura Luhur Batukaru',lon:115.102751,lat:-8.372646,w:46,d:54,h:20,draw:temple(44,52,7,5)},
  {id:'margarana',name:'Monumen Puputan Margarana',lon:115.163798,lat:-8.465008,w:34,d:34,h:20,draw:hero,alias:["Taman Pujaan Bangsa Margarana"]},
  {id:'subakBali',name:'Museum Subak',lon:115.138119,lat:-8.545289,w:52,d:40,h:13,draw:museum}
];
