import * as N from '../../eastern-sites.js';
import { wood } from '../../province-kit.js';

export const sites=[
  {id:'wayag',name:'Kepulauan Wayag',alias:['Wayag','Raja Ampat'],lon:130.04,lat:.16,h:12,zoom:1750,pitch:31,bearing:215,
    outline:[[-106,-50,106,-50,106,28,-106,28]],draw:k=>{
      for(let i=0;i<80;i++){
        const x=102*Math.sin(i*2.4),z=34*Math.cos(i*.61)-12;
        k.tree(x,z,7+i%4);
      }
    }},

  {id:'piaynemo',name:'Gardu Pandang Piaynemo',lon:130.2705962,lat:-0.5641724,h:10,zoom:890,pitch:36,bearing:112,
    outline:[[-16.5,-17,16.5,-17,16.5,17,-16.5,17]],draw:k=>{
      for(let i=0;i<20;i++){
        k.box(wood,0,1+i*.3,14-i*.85,3.3,.35,1);
        for(const s of [-1,1])k.box(wood,s*1.5,1.6+i*.3,14-i*.85,.16,1.5,.16);
      }
      for(const s of [-1,1]){
        k.beam(wood,[s*1.5,2.4,14],[s*1.5,8,-2],.14);
        for(let j=-2;j<=2;j++)k.box(wood,j*2,3.5,-6+s*3,.35,7,.35);
        k.box(wood,s*5,7.8,-6,.2,1.5,7);
      }
      for(let i=0;i<15;i++)k.box(0xb37a43,0,7,-9+i*.45,10,.3,.42);
      for(let i=-5;i<=5;i++)k.box(wood,i,7.7,-9,.15,1.5,.15);
      k.box(wood,0,8.5,-9,10.3,.18,.2);
      for(const s of [-1,1])for(let i=0;i<4;i++)k.tree(s*(8+i%2*4),i*5-5,8);
    }},
  N.site("agungWaisai","Masjid Agung Waisai",130.818967,-0.424023,-1.16,51,51,34,81,k=>{
    N.mosque(k,51,34,N.gold,N.green,2);
  },32),
  N.site("feriWaisai","Pelabuhan Penyeberangan Waisai",130.878798,-0.410128,-0.41,111,37,12,175,k=>{
    N.pier(k,111,37,N.red,false);
  },41),
  N.site("selamatRajaAmpat","Tugu Selamat Datang Raja Ampat",130.810278,-0.42599,0,14,9,11,26,k=>{
    N.plinth(k,9,6,N.white);
    k.shape(N.globe,N.sea,0,8.4,0,5,5,5);
    for(const s of N.sides)N.skin(k,N.sea,(u,v)=>[s*(5+u*1.8),2+(u+1)**2+v,2*v],8,1);
  },32)
];
