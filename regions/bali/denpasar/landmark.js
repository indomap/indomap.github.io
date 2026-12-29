import { bajra, fighters } from '../sculpture.js';
import { museum, temple } from '../architecture.js';
import { port } from '../transport.js';

export const sites=[
  {id:'bajraSandhi',name:'Monumen Bajra Sandhi',lon:115.233895,lat:-8.671752,w:80,d:80,h:46,draw:bajra,alias:["Renon","Monumen Perjuangan Rakyat Bali"]},
  {id:'museumBali',name:'Museum Bali',lon:115.218676,lat:-8.657651,w:52,d:40,h:13,draw:museum},
  {id:'jagatnathaBali',name:'Pura Agung Jagatnatha',lon:115.218864,lat:-8.656903,w:32,d:42,h:23,draw:temple(31,40,9)},
  {id:'puputanBadung',name:'Monumen Puputan Badung',lon:115.217738,lat:-8.656458,w:12,d:12,h:11,draw:fighters},
  {id:'pelabuhanBenoa',name:'Pelabuhan Benoa',lon:115.211767,lat:-8.746619,w:120,d:82,h:34,pad:44,zoom:186,draw:port('cruise'),alias:["Bali Maritime Tourism Hub","Benoa Cruise Terminal"],kind:'transit'},
  {id:'pelabuhanSanur',name:'Pelabuhan Sanur',lon:115.2638,lat:-8.6713,w:64,d:84,h:16,draw:port('fast'),alias:["Sanur Harbour","Matahari Terbit"],angle:1.22,kind:'transit'},
  {id:'pelabuhanSerangan',name:'Pelabuhan Serangan',lon:115.239120,lat:-8.720590,w:64,d:84,h:16,draw:port('fast'),alias:["Serangan Harbour"],angle:1.2,kind:'transit'}
];
