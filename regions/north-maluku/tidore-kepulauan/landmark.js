import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("marimoi","Stadion Marimoi",127.449384,0.674028,1.2,200,121,16,316,k=>{
    N.stadium(k,200,121,16,N.green,0.47,true);
  },49),
  N.site("sonyine","Museum Sonyine Malige",127.443518,0.650149,-0.69,24,22,12,38,k=>{
    N.hall(k,0,-2,21,14,1,6,N.cream,N.red,5);
    N.gable(k,0,6,6,8,8,5,N.white,N.red);
    for(const s of N.sides)k.box(N.white,3*s,3,9,.5,6,.5);
    N.stairs(k,0,8,4,1,4);
  },32),
  N.site("gubernurMalut","Kantor Gubernur Maluku Utara",127.609779,0.755774,-0.26,84,55,24,133,k=>{
    for(const s of N.sides)for(const y of [0,5,10])N.hall(k,25*s,-4,28,21,y,5,N.white,null,6);
    for(const s of N.sides)N.tier(k,s*25,-4,15,31,24,7,N.red,N.white);
    N.hall(k,0,0,22,30,0,15,N.cream,N.red,5);
    N.stairs(k,0,15,14,2,8);
  },32),
  N.site("rayaSofifi","Masjid Raya Sofifi",127.570497,0.739752,1.24,69,69,43,109,k=>{
    N.mosque(k,69,43,N.green,N.gold,2);
  },32)
];
