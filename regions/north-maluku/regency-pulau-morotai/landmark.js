import * as N from '../../eastern-sites.js';
import { red, slate, globe, poles } from '../../province-kit.js';
import { cream } from '../../eastern-architecture.js';

export const sites=[
  {id:'trikoraMorotai',name:'Museum Trikora Morotai',lon:128.2956849,lat:2.0343944,h:14,zoom:74,pitch:32,
    outline:[[-21,-16,21,-16,21,16,-21,16]],draw:k=>{
      k.building(0,-6,35,13,8,cream,red);
      k.box(0xb9ad90,0,.2,8,34,.4,14);
      k.box(slate,0,1,7,5,2,4);
      k.shape(globe,0x878f80,0,3,7,15,2.4,2.4);
      k.box(0x747e6d,0,3,7,3,.4,13);
      k.box(0x747e6d,-5,3.5,7,2,.3,5);
      k.box(red,-6,4,7,1.5,2.6,.25);
      poles(k,13,6,12);
    }},
  N.site("baiturrahmanMorotai","Masjid Agung Baiturrahman Morotai",128.30628,2.059965,2.85,62,62,38,98,k=>{
    N.mosque(k,62,38,N.green,N.white,2);
  },32)
];
