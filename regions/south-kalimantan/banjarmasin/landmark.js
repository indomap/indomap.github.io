import * as K from '../../borneo-kit.js';
import { arcade,cupola,minaret,roof,white,wood,slate,gold } from '../../kalimantan.js';

function sabilal(k){
  const bronze=0x906044;
  k.box(0xd9c8a5,0,.28,0,110,.55,115);
  arcade(k,70,74,13,bronze);
  cupola(k,0,0,14,52,17,bronze);
  for(const s of [-1,1]){
    for(const t of [-1,1])minaret(k,42*s,42*t,21,bronze,6);
    for(let i=-4;i<=4;i++)k.tree(51*s,i*11,6+i%3);
  }
  minaret(k,47,-63,45,bronze,8);
}
function tower(k){
  k.box(0xdfc69e,0,.35,0,17,.7,34);
  for(let i=0;i<3;i++){
    const y=1+5*i;
    k.box(0x335268,0,y+2,0,10,4.6,23);
    k.box(0xc75a2e,0,y,0,15,.85,30);
    for(const s of [-1,1]){
      k.box(white,0,y+.48,15*s,15,.18,.2);
      for(let j=-5;j<=5;j++)k.box(white,j*1.36,y+.94,15*s,.1,.94,.1);
      k.box(gold,0,y+1.42,15*s,15,.14,.14);
      for(let j=-10;j<=10;j++)k.box(white,7*s,y+.93,j*1.4,.1,.95,.1);
    }
    for(const s of [-1,1]){
      for(let j=-3;j<=3;j++)k.box(white,s*6,y+2.4,4*j,.58,4.9,.58);
      k.box(gold,s*7,y+1.1,0,.27,.23,29);
      for(let j=-2;j<=2;j++)k.box(wood,j*3,y+2.4,13*s,.48,4.9,.48);
    }
  }
  k.box(white,0,16,0,14,.7,29);
  for(let j=-1;j<=1;j++)k.shape(roof,white,0,17.8,j*6,12,3.6,6.4);
  // The two open towers flank the three tent roofs on the river side.
  for(const s of K.sides){
    const z=s*13;
    k.box(0xc66a25,0,10.2,z,5,20,4.2);
    for(let j=1;j<=10;j++)k.box(white,0,j*2,z,5.8,.22,4.8);
    for(const t of K.sides){
      k.box(slate,t*2.5,11,z,.4,21,1.6);
      k.beam(0xe18318,[0,20,z],[t*4,23,z+s*2],.7);
      k.beam(0xe18318,[0,20,z],[t*4,23,z-s*2],.7);
      for(const u of K.sides)k.box(wood,2*t,22,z+u*1.5,.35,5,.35);
    }
    k.shape(roof,slate,0,25,z,7,3.5,6);
    k.beam(gold,[0,26,z],[0,28,z],.14);
    for(const t of K.sides)k.beam(0xdd8624,[-2,20,z],[-4.5,23.5,z+4*t],.45);
  }
}
export const sites=[
  {id:'sabilalMuhtadin',name:'Masjid Raya Sabilal Muhtadin',lon:114.591279,lat:-3.318967,angle:-.34,h:46,zoom:206,draw:sabilal,
    outline:[[-48,-48,41,-48,41,-69,53,-69,53,48,-48,48]]},
  {id:'menaraSiring',name:'Menara Pandang Siring',alias:['Siring Martapura'],lon:114.593121,lat:-3.317037,angle:-.16,h:29,zoom:90,pitch:22,bearing:-104,draw:tower,
    outline:[[-8,-17,8,-17,8,17,-8,17]]},
  {id:'museumWasaka',name:'Museum Wasaka',lon:114.609086,lat:-3.303851,h:18,zoom:53,draw:k=>{
    k.box(wood,0,4,0,17,6,21);
    k.shape(roof,0x774138,0,9,0,22,5,27);
    k.shape(roof,0x88472f,0,13,-2,14,10,18);
    for(let i=-3;i<=3;i++){
      k.box(white,2.6*i,4,11,.35,7,.35);
      k.box(slate,2.6*i,4.5,10.6,1.5,2.5,.25);
    }
    k.box(gold,0,6.7,11.3,18,.35,.3);
    k.text('WASAKA',0,6,11.6,6);
    for(let j=0;j<5;j++)k.box(wood,0,.15*(j+1),14-j*.5,4,.3*(j+1),.6);
  },outline:[[-11,-13,11,-13,11,14,-11,14]]},
  K.site("suriansyah","Masjid Sultan Suriansyah",114.57619,-3.294356,-0.26,39,34,27,66,k=>{
    K.tajug(k,34,32,4,K.green,K.iron);
    K.stilt(k,-17,0,7,8,4,K.green,K.iron,1);
    K.cupola(k,0,0,22,3,1,K.gold);
  },30),
  K.site("bekantan","Patung Bekantan",114.594493,-3.321808,-1.4,10,9,9,23,k=>{
    const fur=0xa6572d,skin=0xdf946a;
    K.circle(k,K.slate,.5,8,1);
    k.shape(K.globe,fur,0,3.5,0,4.2,5.7,3.9);
    k.shape(K.globe,0xe7c6a1,0,3.3,.85,3.7,4.8,3);
    k.shape(K.globe,fur,0,6.5,.4,3.1,3.3,3);
    k.shape(K.globe,skin,0,6.5,1.5,2.3,2.4,1.6);
    k.shape(K.globe,skin,0,6.15,2.35,1,1.6,1.1);
    for(const s of K.sides){
      k.shape(K.globe,K.ink,s*.49,6.93,2.2,.28,.27,.23);
      k.shape(K.globe,fur,s*1.8,2,1,1.5,2.1,3.4);
      K.circle(k,K.iron,1.2,1,.4,s*1.4,2.7);
      k.beam(fur,[s*1.25,5,.4],[s*2.5,3.9,1],.55);
      const end=[s*1.8,s>0?6.7:2.6,2.1];
      k.beam(0xdbc1ad,[s*2.5,3.9,1],end,.42);
      k.shape(K.globe,K.iron,...end,.77,1,.7);
    }
    k.beam(fur,[0,1.6,0],[-3,1,-2],.3);
  },17),
  K.site("poAnKiong","Kelenteng Po An Kiong",114.592841,-3.325826,1.2,23,19,14,35,k=>{
    K.shrine(k,20,16);
  },30)
];
