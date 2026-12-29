import * as S from '../../sulawesi-architecture.js';
import { circle, wood, white, red, gold, globe } from '../../province-kit.js';
import { stadium, prayerHall } from '../../sulawesi.js';

export const sites=[
  {id:'manakarra',name:'Anjungan Pantai Manakarra',lon:118.889605,lat:-2.670895,h:15,zoom:145,pitch:33,
    outline:[[-44,-18,-18,-44,18,-44,44,-18,44,18,18,44,-18,44,-44,18]],draw:k=>{
      circle(k,0xa18c69,0,87,1);
      circle(k,0xeac690,.65,83,.5);
      circle(k,0xbf7353,1,56,.4);
      circle(k,white,1.3,43,.3);
      for(const s of [-1,1])k.box(wood,s*6,8,0,1.2,14,1.2);
      k.box(red,0,14,0,15,1,1.5);
      k.shape(globe,gold,0,8,0,10,10,1.6);
      k.shape(globe,0xaa5727,0,8,.7,4,4,1.4);
      for(let i=-4;i<=4;i++)k.tree(35*Math.sin(i*.46),-35*Math.cos(i*.46),8);
      k.text('MANAKARRA',-5,3,10,24);
    }},
  {id:'stadionManakarra',name:'Stadion Manakarra',lon:118.894712,lat:-2.681687,h:28,zoom:222,pitch:46,angle:-0.54,
    outline:[[-70,-92,70,-92,70,92,-70,92]],draw:k=>stadium(k,red,null)},
  {id:'rayaMamuju',name:'Masjid Raya Mamuju',lon:118.888372,lat:-2.674986,h:42,zoom:132,pitch:22,
    outline:[[-28,-39,28,-39,28,39,-28,39]],draw:k=>prayerHall(k,0x1b9c92,42,60,42)},
  S.site("gubernurSulbar","Kantor Gubernur Sulawesi Barat",118.852798,-2.66492,-0.1,81,51,29,128,k=>{
    for(let i=0;i<4;i++)S.hall(k,0,0,75,24,i*4.5,4.5,S.cream,i===3?S.red:null,17);
    S.gable(k,0,8,18,26,29,10,S.wood,S.red);
    for(let i=-2;i<=2;i++)k.box(S.white,i*5,9,20,1.4,18,1.4);
    S.stairs(k,0,21,23,2,7);
  },28),
  S.site("muttahidah","Masjid Jami Nurul Muttahidah",118.8901,-2.671299,1.02,31,28,27,64,k=>{
    S.hall(k,0,0,29,25,0,6,0xc99b70,null);
    S.hall(k,0,0,28,24,6,6,0x986246,null);
    S.cupola(k,0,0,12,16,9,S.bronze);
    for(let i=-4;i<=4;i++)k.box(S.cream,i*3.6,6,13,.7,12,1);
  },30)
];
