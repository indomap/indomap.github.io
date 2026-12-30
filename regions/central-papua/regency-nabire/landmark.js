import * as N from '../../eastern-sites.js';
import { white, slate, roof, poles } from '../../province-kit.js';
import { cream } from '../../eastern-architecture.js';

export const sites=[
  {id:'penyeberanganNabire',name:'Pelabuhan Penyeberangan Nabire',lon:135.5827975,lat:-3.2380362,h:14,zoom:151,pitch:41,angle:0.56,
    outline:[[-46.5,-38,46.5,-38,46.5,38,-46.5,38]],draw:k=>{
      k.box(0x928d7d,0,.18,0,86,.35,62);
      k.building(-27,-3,24,21,8,cream,0x476b8b);
      k.box(slate,-9,.42,0,10,.12,62);
      for(let j=-5;j<=5;j++){
        k.box(white,-9,.53,j*5,.15,.08,2.8);
        for(const x of [6,16])k.box(white,x,2.6,j*4,.44,5,.44);
      }
      k.shape(roof,0x35839c,11,6,0,15,3,47);
      poles(k,-25,16,14);
    }},
  N.site("gubernurTengah","Kantor Gubernur Papua Tengah",135.49795,-3.366307,-1.25,81,18,14,128,k=>{
    for(let i=0;i<2;i++)N.hall(k,0,-2,77,10,4*i,4,N.white,i===1?N.red:null,16);
    for(const x of [-6,-4,4,6])k.box(N.cream,x,4,6,.7,8,.7);
    N.gable(k,0,4,8,15,6,5,N.white,N.red);
    N.stairs(k,0,6,8,1,4);
  },32)
];
