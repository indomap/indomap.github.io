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
    }}
];
