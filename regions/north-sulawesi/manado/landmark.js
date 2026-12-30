import * as S from '../../sulawesi-architecture.js';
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
    }},
  S.site("yesusManado","Monumen Yesus Memberkati",124.847767,1.438155,-0.8,62,64,50,95,k=>{
    S.circle(k,0x917f66,.6,40,1.2);
    for(let i=0;i<18;i++){
      const a=i*2.4;
      k.tree(26*Math.sin(a),26*Math.cos(a),6+i%6);
      k.beam(i%2?0x685d51:0x817568,[13*Math.sin(a),0,11*Math.cos(a)],[6*Math.sin(a),13+i%5,5*Math.cos(a)-4],2.8);
    }
    S.blessing(k,true);
  },17),
  S.site("sentrumManado","Gereja Sentrum Manado",124.841183,1.489957,1.34,19,64,24,101,k=>{
    S.church(k,19,62,24,S.white,S.red,false);
  },26),
  S.site("katedralManado","Katedral Hati Tersuci Maria",124.837237,1.483308,1.49,26,44,35,83,k=>{
    S.church(k,25,43,35,S.white,S.slate,true);
  },23),
  S.site("museumSulut","Museum Negeri Sulawesi Utara",124.844691,1.488049,-0.03,83,53,19,131,k=>{
    S.stilt(k,0,0,61,21,7,S.cream,S.red,4);
    S.hall(k,0,9,22,14,4,8,S.white,S.red,5);
    S.tier(k,0,7,13,19,14,6,S.red,S.white);
    S.stairs(k,0,16,12,4,14);
    for(const s of S.sides)S.hall(k,s*34,-4,13,32,0,7,S.cream,S.red,3);
  },30),
  S.site("soekarnoManado","Jembatan Ir. Soekarno Manado",124.83974,1.49618,1.304,636,18,63,390,k=>{
    S.crossing(k,636,16,120,15,'port');
  },22)
];
