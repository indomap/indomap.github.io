import * as N from '../../nusa-architecture.js';
export const sites=[
  N.site("ntPuraMeru","Pura Meru",116.131963,-8.587752,-0.03,128,42,26,202,k=>{
    N.court(k,125,39);
    for(const i of [-1,0,1])N.meru(k,30,i*12,i?9:11);
    for(const i of [-1,1])N.bale(k,-28,i*10,25,8);
    N.gate(k,-5,18,12);
  },30),
  N.site("mayura","Taman Mayura",116.133106,-8.586835,-0.04,192,83,15,303,k=>{
    N.court(k,188,80);
    k.box(N.water,0,.42,0,169,.22,65);
    N.terrace(k,0,0,32,20,1.7);
    N.bale(k,0,0,24,14,1.8);
    k.box(N.white,0,.88,26,4,.7,32);
    N.gate(k,0,39,9);
  },48),
  N.site("museumNTB","Museum Negeri Nusa Tenggara Barat",116.085886,-8.585067,0,48,34,12,76,k=>{
    N.hall(k,0,-6,44,17,0,6,N.white,N.tile,9);
    N.lumbung(k,-12,10);
    N.stairs(k,0,3,8,1,4);
  },30),
  N.site("ntMasjidHubbulWathan","Masjid Hubbul Wathan",116.102565,-8.57155,0.0,134,128,99,235,k=>{
    N.mosque(k,95,61,N.gold,N.green,4);
    N.minaret(k,56,-44,99,N.gold,12);
    for(let i=0;i<24;i++)N.skin(k,i%2?N.green:N.gold,(u,v)=>{
      const a=(i+u*.48*(1-Math.abs(v)))*Math.PI/12,b=.69+v*.55;
      return [18.7*Math.cos(b)*Math.cos(a),30.44+17.9*Math.sin(b),18.7*Math.cos(b)*Math.sin(a)];
    },2,6);
  },30)
];
