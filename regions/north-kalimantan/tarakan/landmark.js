import * as K from '../../borneo-kit.js';
import { slate,red, roof,white,wood,gold,green,circle } from '../../kalimantan.js';

function baloy(k){
  k.box(0x879c50,0,.13,0,42,.26,42);
  k.lake(0,-12,34,15);
  for(const [x,z,w,d,h] of [[0,4,25,14,6],[0,-12,10,8,4]]){
    for(const s of [-1,1])for(let i=-3;i<=3;i++){
      k.box(wood,x+i*w/7,(h+2)/2,z+s*(d/2-.4),.38,h+2,.38);
      if(k.detail)k.box(gold,x+i*w/7,h+1,z+s*d/2,.48,.8,.12);
    }
    k.box(wood,x,2,z,w+1,.54,d+1);
    k.box(0xb17843,x,2+h/2,z,w-2,h,d-3);
    k.box(0x354d52,x,h*.57+2,z+d/2-1.46,w-3,h*.36,.12);
    k.shape(roof,0x734233,x,h+4,z,w+5,4,d+4);
    k.shape(roof,0xa35735,x,h+6.3,z,w*.81,4,d*.76);
    for(const s of [-1,1])k.beam(gold,[x,h+8,z],[x+s*w*.47,h+9,z],.24);
    k.box(gold,x,h+2,z+d/2,w+.6,.38,.35);
  }
  k.box(wood,0,2,-5,3,.45,6);
  for(let i=0;i<8;i++)k.box(wood,0,.14*(i+1),15-i*.54,5,.28*(i+1),.6);
}
function berlabuh(k){
  k.box(0x8fa75b,0,.2,0,78,.4,66);
  k.box(0xd6b894,0,.5,0,7,.27,66);
  k.box(0xd6b894,0,.5,24,78,.3,8);
  circle(k,white,.56,30,.3);
  circle(k,0x419fb1,.74,26,.18);
  for(let i=0;i<14;i++){
    const a=i*Math.PI/7;
    k.beam(0xb6e4ed,[10*Math.sin(a),.9,10*Math.cos(a)],[6*Math.sin(a),3.4,6*Math.cos(a)],.17);
  }
  for(const s of [-1,1]){
    for(let j=-3;j<=3;j++)k.tree(s*32,j*7,7+j%2);
    for(let j=-1;j<=1;j++){
      const x=s*21,z=j*18;
      for(const a of [-1,1])for(const b of [-1,1])k.box(wood,x+a*2,2,z+b*2,.25,4,.25);
      k.shape(roof,green,x,5,z,7,2.5,7);
    }
  }
  k.box(wood,0,1.7,29,29,2.3,.55);
  k.text('TAMAN BERLABUH',0,1.8,29.32,14);
}
export const sites=[
  {id:'baloyTidung',name:'Baloy Mayo Adat Tidung',alias:['Rumah Baloy'],lon:117.554521,lat:3.33263,angle:.35,h:16,zoom:63,draw:baloy,
    outline:[[-14,-18,14,-18,14,15,-14,15]]},
  {id:'tamanBerlabuh',name:'Taman Berlabuh Tarakan',kind:'park',lon:117.592159,lat:3.286486,h:11,zoom:125,pitch:44,draw:berlabuh,
    outline:[[-39,-33,39,-33,39,33,-39,33]]},
  {id:'museumPerangTarakan',name:'Museum Sejarah Perang Dunia II Tarakan',lon:117.620305,lat:3.299078,h:14,zoom:66,draw:k=>{
    k.building(0,-2,32,18,7,white,red);
    k.box(slate,0,5,8,11,9,4);
    k.shape(roof,red,0,11,8,15,4,8);
    for(const s of [-1,1])k.box(white,s*5,4,11,1,8,1);
    k.text('TARAKAN',0,7,10.2,8);
    for(let j=0;j<4;j++)k.box(white,0,.16*(j+1),14-j,9,.32*(j+1),1);
  },outline:[[-17,-13,17,-13,17,9,7,9,7,14,-7,14,-7,9,-17,9]]},
  K.site("datuAdil","Stadion Datu Adil",117.608587,3.309337,-1.27,199,129,17,306,k=>{
    K.stadium(k,197,128,17,K.blue,.57,true);
  },51),
  K.site("pompaTarakan","Tugu Pompa Minyak",117.60967,3.308674,0.35,15,7,10,25,k=>{
    k.box(K.slate,0,.35,0,13,.7,5);
    for(const s of K.sides)for(const t of K.sides)k.beam(K.ink,[s*2,.6,t*1.5],[0,7,t*.55],.18);
    k.beam(K.red,[-5,6,0],[5,8,0],.45);
    k.beam(K.red,[5,8,0],[5.7,5,0],.68);
    k.beam(K.ink,[5.7,5,0],[5.7,.5,0],.09);
    k.shape(K.globe,K.ink,-4,2,0,3,3,1.4);
    k.beam(K.slate,[-5,6,0],[-4,2,0],.2);
  },18),
  K.site("toaPekKong","Kelenteng Toa Pek Kong Tarakan",117.602137,3.305624,0.66,20,11,14,36,k=>{
    K.shrine(k,19,11);
  },30)
];
