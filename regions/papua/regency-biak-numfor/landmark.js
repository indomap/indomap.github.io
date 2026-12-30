import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("baiturBiak","Masjid Agung Baiturrahman Biak",136.087403,-1.185717,-0.14,53,53,36,85,k=>{
    N.mosque(k,53,36,N.green,N.green,1);
  },32),
  N.site("perangBiak","Monumen Perang Dunia II Biak",136.155795,-1.192932,0,29,21,8,46,k=>{
    k.box(N.stone,0,.6,0,26,1.2,14);
    k.box(N.slate,0,3,-5,22,4,1.3);
    N.plinth(k,7,8,N.stone);
    N.stairs(k,0,7,14,1.2,5);
  },32),
  N.site("mokmer","Pelabuhan Penyeberangan Mokmer",136.148599,-1.198379,0.35,81,33,12,128,k=>{
    N.pier(k,81,33,N.sea,false);
  },41)
];
