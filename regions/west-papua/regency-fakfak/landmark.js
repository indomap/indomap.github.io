import * as N from '../../eastern-sites.js';
export const sites=[
  N.site("tubirSeram","Tugu Tubir Seram",132.323617,-2.951496,0,15,15,15,36,k=>{
    N.memorial(k,15,N.white);
  },32),
  N.site("rayaFakfak","Masjid Agung Fakfak",132.289207,-2.927702,0.92,49,49,34,81,k=>{
    N.mosque(k,49,34,N.green,N.white,2);
  },32),
  N.site("novemberFakfak","Stadion 16 November",132.305264,-2.923856,1.15,152,110,14,240,k=>{
    N.stadium(k,152,110,14,N.red,0.38,false);
  },49)
];
