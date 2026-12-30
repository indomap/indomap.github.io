import { circuit, trackOutline } from './mandalika.js';
import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("ntSade","Desa Adat Sade",116.29219,-8.839399,0,70,46,9,111,k=>{
    for(const s of N.sides)for(const x of [-26,-9,9,26]){
      N.hall(k,x,s*15,12,9,0,3,N.sand,null,1);
      N.tier(k,x,s*15,3,15,13,5,N.palm,N.wood);
    }
    for(const x of [-23,-11,5,20])N.lumbung(k,x,0);
  },42),
  N.site("agungPraya","Masjid Agung Praya",116.267634,-8.702558,2.74,75,68,38,118,k=>{
    N.mosque(k,68,38,N.green,N.gold,2);
  },30),
  {...N.site("ntSirkuitMandalika","Sirkuit Internasional Mandalika",116.305419,-8.898628,0,1120,1530,17,2417,k=>{
    circuit(k);
  },66),outline:trackOutline}
];
