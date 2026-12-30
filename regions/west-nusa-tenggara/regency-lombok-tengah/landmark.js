import { circuit, trackOutline, gate, welcome } from './mandalika.js';
import { pullman, paradise } from './coast.js';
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
  {...N.site("ntSirkuitMandalika","Sirkuit Internasional Mandalika",116.305419,-8.898628,0,1120,1530,19,2417,k=>{
    circuit(k);
  },66),outline:trackOutline,keep:(x,z)=>x>-345&&x<-195&&z>470&&z<680-.55*(x+315)},
  {...N.site("ntGerbangMandalika","Gerbang Sirkuit Mandalika",116.30546,-8.89218,-2.65,36,21,8,49,gate,24),bearing:192},
  {...N.site("ntSonggong","Bundaran Songgong",116.32154,-8.89479,Math.PI,60,60,9,82,welcome,20),
    outline:[Array.from({length:32},(_,i)=>[39*Math.cos(i*Math.PI/16),39*Math.sin(i*Math.PI/16)]).flat()],bearing:180},
  N.site("ntPullman","Pullman Lombok Mandalika",116.2957724,-8.9006113,-.8,166,202,23,312,pullman,44),
  N.site("ntKutaParadise","Kuta Paradise",116.28975,-8.895125,-.31,44,54,9,104,paradise,38)
];
