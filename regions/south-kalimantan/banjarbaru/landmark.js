import { roof,wood,white,gold,red,poles } from '../../kalimantan.js';

function museum(k){
  k.box(0xd9cdb3,0,.24,0,60,.48,42);
  k.box(white,0,5,0,48,10,25);
  for(const s of [-1,1]){
    k.shape(roof,red,16*s,12,0,22,6,30);
    for(let j=0;j<5;j++){
      k.box(wood,s*(9+j*3.4),5,12.55,2.6,6,.38);
      k.box(0x325368,s*(9+j*3.4),5,12.85,2,5,.26);
    }
    k.tree(s*26,16,7);
  }
  // Steep central ridge of a Banjar high-roof house.
  k.shape(roof,0x88382c,0,18,0,17,19,31);
  k.box(wood,0,6,14,13,11,4);
  k.shape(roof,red,0,12,14,18,5,11);
  for(const s of [-1,1])k.box(gold,5*s,6,16.2,.7,11,.7);
  k.box(0x33484f,0,3.5,16.1,6,7,.22);
  k.text('LAMBUNG MANGKURAT',0,9,16.25,9);
  poles(k,-18,18,14);
}
export const sites=[
  {id:'museumLambungMangkurat',name:'Museum Lambung Mangkurat',lon:114.838177,lat:-3.442171,angle:Math.PI/2,h:28,zoom:105,draw:museum,
    outline:[[-25,-15,25,-15,25,15,10,15,10,19,-10,19,-10,15,-25,15]]}
];
