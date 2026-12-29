import { circle, wood, white, gold, globe, roof } from '../../province-kit.js';
import { stiltHouse } from '../../sulawesi.js';

export const sites=[
  {id:'maligeButon',name:'Keraton Malige',lon:122.606813,lat:-5.457838,h:22,zoom:61,pitch:33,
    outline:[[-15,-9,15,-9,15,9,-15,9]],draw:k=>stiltHouse(k,26,11,4,0xb67642)},
  {id:'masjidKeratonButon',name:'Masjid Keraton Buton',lon:122.602058,lat:-5.473813,h:25,zoom:80,pitch:33,
    outline:[[-19,-19,19,-19,19,19,-19,19]],draw:k=>{
      k.box(white,0,3.6,0,26,7.2,26);
      for(let j=0;j<3;j++){
        const w=34-j*10;
        k.shape(roof,0x695041,0,9+j*5,0,w,8,w);
        k.box(wood,0,7+j*5,0,w*.52,5,w*.52);
      }
      for(let i=-3;i<=3;i++)k.box(wood,i*4,3,14,.65,6,.65);
      circle(k,gold,23,.45,4);
      k.shape(globe,gold,0,24,0,1.5,1.5,1.5);
    }}
];
