import * as N from '../../eastern-sites.js';
import { gold, green, arcade, cupola, minaret } from '../../province-kit.js';

export const sites=[
  {id:'akbarSorong',name:'Masjid Raya Al Akbar Sorong',lon:131.2820054,lat:-0.8820482,h:38,zoom:118,pitch:27,angle:-0.41888,
    outline:[[-36.5,-32,36.5,-32,36.5,32,-36.5,32]],draw:k=>{
      arcade(k,51,42,14,green);
      cupola(k,0,0,15,27,12,0x5ca486);
      for(const s of [-1,1]){
        minaret(k,s*30,-20,38,green,5);
        cupola(k,s*19,14,15,8,4,gold);
      }
    }},
  N.site("kristusSorong","Katedral Kristus Raja Sorong",131.251811,-0.864169,-1.501,35,48,31,76,k=>{
    N.church(k,32,40,31,N.white,N.slate,true);
  },32),
  N.site("wombik","Stadion Wombik",131.333102,-0.927249,1.42,205,132,19,324,k=>{
    N.stadium(k,205,132,19,N.sea,0.62,true);
  },49),
  N.site("pelabuhanSorong","Pelabuhan Sorong",131.246164,-0.87816,0,135,46,23,213,k=>{
    N.pier(k,135,46,N.sea,true);
  },41)
];
