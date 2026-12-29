import { wood, red, gold, globe, roof } from '../../province-kit.js';
import { stadium } from '../../sulawesi.js';

export const sites=[
  {id:'banHinKiong',name:'Kelenteng Ban Hin Kiong',lon:124.844839,lat:1.493887,h:13,zoom:42,pitch:33,
    outline:[[-12,-7,12,-7,12,7,-12,7]],draw:k=>{
      k.box(red,0,3,0,19,6,9);
      for(const s of [-1,1])for(let j=0;j<2;j++){
        const y=6+j*3,w=23-j*6;
        k.shape(roof,0xb43422,0,y,0,w,4,13-j*3);
        k.beam(gold,[0,y+2,0],[s*w*.38,y+2,0],.23);
        k.beam(gold,[s*w*.38,y+2,0],[s*w*.48,y+3.45,0],.25);
      }
      for(let j=-2;j<=2;j++){
        k.box(gold,j*4,2.6,5,.45,5,.45);
        k.shape(globe,red,j*4,4.3,6,1.1,1.5,1.1);
      }
      k.box(wood,0,1.7,4.6,3,3.4,.3);
    }},
  {id:'klabatManado',name:'Stadion Klabat',lon:124.835732,lat:1.458673,h:28,zoom:208,pitch:46,
    outline:[[-67,-82,67,-82,67,82,-67,82]],draw:k=>stadium(k,0x315f9c,0x416c9b)},
  {id:'bersehatiManado',name:'Pasar Bersehati',lon:124.841545,lat:1.49802,h:15,zoom:175,pitch:46,
    outline:[[-60,-65,60,-65,60,65,-60,65]],draw:k=>{
      for(const s of [-1,1]){
        k.building(s*29,0,42,90,8,0xf1bb63,0x4d8192);
        for(let j=-4;j<=4;j++){
          k.box(j%2?red:gold,s*7,3.5,j*9,5,.6,8);
          k.box(wood,s*7,1.1,j*9,3,2,6);
        }
      }
      k.text('BERSEHATI',0,8,46,36);
    }}
];
