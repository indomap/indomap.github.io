import * as K from '../../borneo-kit.js';
import { longhouse,arcade,cupola,minaret,green, circle,cone,globe,white,gold,red,slate,poles } from '../../kalimantan.js';

function bundaran(k){
  circle(k,0x849b54,.12,142,.24);
  circle(k,0xe0cbaa,.33,110,.24);
  circle(k,0x379aa4,.51,88,.22);
  circle(k,slate,.85,46,1.2);
  circle(k,white,1.6,38,.44);
  for(let i=0;i<32;i++){
    const a=i*Math.PI/16,x=Math.sin(a),z=Math.cos(a);
    k.box(i%2?gold:red,x*50,.54,z*50,4,.24,7,a);
    if(k.detail)k.beam(0xbce7ed,[37*x,.6,37*z],[34*x,3+i%3,34*z],.23);
    if(!(i%2))k.tree(x*61,z*61,6);
  }
  // Paired ribs frame the tall, shield-shaped opening.
  for(const s of [-1,1])for(let i=0;i<5;i++){
    const t=i*1.45,z=(i-2)*2.4;
    const line=[[s*(1+t),2,z],[s*(10+t),11,z],[s*(10+t),33,z],[s*(1+t),44,z]];
    for(let j=1;j<line.length;j++)k.beam([gold,red,slate,white,gold][i],line[j-1],line[j],1.65);
  }
  for(const s of [-1,1])for(let i=0;i<7;i++)
    k.beam(gold,[0,43,0],[s*(7+i*1.9),49-i*.57,0],.9);
  k.shape(globe,slate,0,46,0,6,7,5);
  k.beam(gold,[0,47,0],[5,48,0],1.25);
}
function foundation(k){
  k.box(0xd8cbb9,0,.18,0,18,.35,18);
  for(let i=0;i<4;i++)k.box(slate,0,.5+i*.4,0,10-i*1.4,.42,8-i);
  k.box(white,0,3,0,5,3,4);
  k.box(slate,0,3,2.05,3.7,1.85,.14);
  k.text('PALANGKA RAYA',0,3,2.14,3.3);
  for(const s of [-1,1])k.beam(white,[s*1.6,4,0],[s*.45,12,0],.75);
  for(let i=-1;i<=1;i++)k.shape(cone,i?red:gold,i*.55,13,0,1.35,i?3:5,1.35);
  poles(k,-6,2,10);
}
export const sites=[
  {id:'bundaranBesar',name:'Bundaran Besar Palangka Raya',lon:113.916445,lat:-2.20746,h:51,zoom:165,pitch:36,draw:bundaran,
    outline:[[74,0,68,28,52,52,28,68,0,74,-28,68,-52,52,-68,28,-74,0,-68,-28,-52,-52,-28,-68,0,-74,28,-68,52,-52,68,-28]]},
  {id:'tuguSoekarnoKalteng',name:'Tugu Soekarno Palangka Raya',alias:['Tugu Tiang Pancang'],lon:113.921085,lat:-2.204769,h:16,zoom:40,draw:foundation,
    outline:[[-8,-8,8,-8,8,8,-8,8]]},
  {id:'betangPalangka',name:'Rumah Betang Universitas Palangka Raya',lon:113.892879,lat:-2.217777,angle:1.57,h:17,zoom:64,draw:k=>longhouse(k,30,15,slate),
    outline:[[-16,-9,16,-9,16,13,-16,13]]},
  {id:'darussalamPalangka',name:'Masjid Raya Darussalam Palangka Raya',lon:113.89022,lat:-2.230718,angle:-.31,h:48,zoom:161,draw:k=>{
    arcade(k,62,63,14,green);
    cupola(k,0,0,15,38,18,green);
    for(const s of [-1,1]){
      minaret(k,36*s,32,45,green,6.4);
      for(const t of [-1,1])cupola(k,23*s,23*t,15,12,6,gold);
    }
  },outline:[[-40,-39,40,-39,40,39,-40,39]]},
  K.site("isenMulang","Istana Isen Mulang",113.918617,-2.206182,-1.04,44,36,17,68,k=>{
    K.hall(k,0,0,39,21,0,6,K.white,null,11);
    for(const s of K.sides)K.hall(k,14*s,0,13,29,0,6,K.white,K.iron,4);
    K.tier(k,0,0,7,20,32,10,K.iron,K.gold);
    for(const s of K.sides)k.box(K.white,s*6,3.5,14,1,7,1);
  },30),
  K.site("balanga","Museum Balanga",113.901239,-2.195792,1.91,71,48,17,109,k=>{
    K.lamin(k,64,23,K.iron,0);
    K.tier(k,0,13,9,18,13,8,K.iron,K.gold);
    K.stairs(k,0,17,9,3,9);
  },30),
  K.site("nurulIslam","Masjid Raya Nurul Islam",113.935722,-2.209991,1.07,52,49,33,84,k=>{
    K.arcade(k,43,40,10,K.green);
    K.cupola(k,0,-3,11,22,11,K.green);
    for(const s of K.sides)K.minaret(k,s*22,20,33,K.green,5);
  },30),
  K.site("betangEkaTingang","Betang Eka Tingang Nganderang",113.919505,-2.207169,-1.04,38,20,16,59,k=>{
    K.lamin(k,35,16,K.iron,0);
  },30)
];
