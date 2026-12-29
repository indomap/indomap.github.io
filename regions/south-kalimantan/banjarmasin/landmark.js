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
    k.box(wood,0,y,0,15,.65,30);
    for(const s of [-1,1]){
      for(let j=-3;j<=3;j++)k.box(white,s*6,y+2.4,4*j,.58,4.9,.58);
      k.box(gold,s*7,y+1.1,0,.27,.23,29);
      for(let j=-2;j<=2;j++)k.box(wood,j*3,y+2.4,13*s,.48,4.9,.48);
    }
  }
  for(let i=-1;i<=1;i++){
    const y=i?16:18;
    k.box(wood,0,y-1,10*i,13,2,10);
    k.shape(roof,slate,0,y+3,10*i,17,6,14);
    k.shape(roof,0x8d4a35,0,y+6,10*i,9,6,8);
    k.beam(gold,[0,y+8,10*i],[0,y+10,10*i],.17);
  }
  k.text('SIRING',0,13,13.5,8);
}
export const sites=[
  {id:'sabilalMuhtadin',name:'Masjid Raya Sabilal Muhtadin',lon:114.591279,lat:-3.318967,angle:-.34,h:46,zoom:206,draw:sabilal,
    outline:[[-48,-48,41,-48,41,-69,53,-69,53,48,-48,48]]},
  {id:'menaraSiring',name:'Menara Pandang Siring',alias:['Siring Martapura'],lon:114.593121,lat:-3.317037,angle:-.16,h:29,zoom:69,bearing:58,draw:tower,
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
  },outline:[[-11,-13,11,-13,11,14,-11,14]]}
];
