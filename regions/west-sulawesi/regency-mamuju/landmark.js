import { circle, wood, white, red, gold, globe } from '../../province-kit.js';
import { stadium, prayerHall } from '../../sulawesi.js';

export const sites=[
  {id:'manakarra',name:'Anjungan Pantai Manakarra',lon:118.889605,lat:-2.670895,h:15,zoom:145,pitch:33,
    outline:[[-57,-45,57,-45,57,45,-57,45]],draw:k=>{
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
    outline:[[-28,-39,28,-39,28,39,-28,39]],draw:k=>prayerHall(k,0x1b9c92,42,60,42)}
];
