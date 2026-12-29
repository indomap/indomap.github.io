import * as K from '../../borneo-kit.js';
import { white,slate,gold,poles } from '../../kalimantan.js';

function mulawarman(k){
  k.box(0xd2c6a5,0,.28,0,93,.56,60);
  k.building(0,-6,87,27,10,white,0);
  for(const s of [-1,1]){
    k.building(s*33,7,19,23,12,white,0);
    k.box(white,s*14,8,13,6,16,12);
    for(let j=0;j<3;j++)k.box(slate,s*14,10+j*2.1,19.15,4,.85,.32);
    for(let i=0;i<4;i++)k.tree(s*(21+i*6),26,6);
  }
  k.box(slate,0,6,12,23,12,5);
  for(let i=-3;i<=3;i++)k.box(white,i*3.3,6,16,1.2,12,2);
  k.box(white,0,13,15,24,3,6);
  k.box(gold,0,14.6,15,24,.25,6);
  k.text('MUSEUM MULAWARMAN',0,13,18.1,15);
  for(let i=0;i<5;i++)k.box(white,0,.14*i+.2,24-i,19,.28*i+.4,1);
  poles(k,-16,25,16);
}
export const sites=[
  {id:'museumMulawarman',name:'Museum Mulawarman',alias:['Kutai Kartanegara','Tenggarong'],lon:116.990094,lat:-.413269,h:18,zoom:145,draw:mulawarman,
    outline:[[-46,-24,46,-24,46,22,-46,22]]},
  K.site("tuahHimba","Museum Kayu Tuah Himba",116.970887,-0.40565,-0.64,20,20,13,33,k=>{
    K.stilt(k,0,0,19,16,5,K.wood,K.iron);
    K.tier(k,0,6,7,10,12,6,K.iron,K.gold);
    K.stairs(k,0,10,4,2,7);
  },30)
];
