import { site, circle, cupola, minaret, roof, globe, cone, white, gold, slate, red, green, ink, cream, sides, hall, stairs } from '../../sumatra-architecture.js';

export const sites=[
  site("maimun","Istana Maimun",98.683831,3.575237,1.771,79,37,26,109,k=>{
    for(const s of sides)hall(k,s*25,0,24,17,0,10,0xffce43,slate,6);
    hall(k,0,0,29,25,0,12,0xffce43,slate,7);
    hall(k,0,14,14,8,0,10,cream,slate,3);
    for(let i=-9;i<=9;i++){
      const z=Math.abs(i)<2?18.2:Math.abs(i)<4?12.7:8.8;
      k.box(gold,i*3.7,5,z,.6,10,.65);
      if(Math.abs(i)<2)k.shape(globe,ink,i*3.7,8,z-.32,2.7,3,.4);
    }
    for(const s of [-1,0,1])cupola(k,s*26,0,s?14:18,s?6:9,s?3:4,ink);
    stairs(k,0,18,9,3,9);
  },32),
  site("tjongFie","Rumah Tjong A Fie",98.680557,3.585571,1.0,40,41,17,71,k=>{
    for(const s of sides){
      hall(k,0,s*12,34,11,0,5,cream,null,9);
      hall(k,0,s*12,34,11,5,5,cream,red,9);
      hall(k,s*14,0,6,15,0,8,white,red,3);
    }
    for(let i=-4;i<=4;i++)for(const t of sides)k.box(green,i*34/9+t*1.23,7.6,17.7,.6,3,.3);
    for(const s of sides)k.box(red,s*3,2.5,20,.58,5,.58);
    k.shape(roof,red,0,6,20,9,2,4);
  },32),
  site("tirtanadi","Menara Air Tirtanadi",98.685088,3.582175,0,17,17,43,63,k=>{
    const point=(i,y)=>[Math.cos(i*Math.PI/4)*6,y,Math.sin(i*Math.PI/4)*6];
    for(let i=0;i<8;i++){
      k.beam(ink,point(i,0),point(i,28),.38);
      for(let j=0;j<4;j++)for(const t of [0,1])k.beam(slate,point(i+t,j*7),point(i+1-t,j*7+7),.15);
    }
    for(let i=1;i<=4;i++)circle(k,ink,i*7,13,.45);
    circle(k,white,33,14,10);
    for(const y of [29,37])circle(k,red,y,14.5,.7);
    k.shape(cone,slate,0,40,0,16,5,16);
  },20),
  site("mashunMedan","Masjid Raya Al-Mashun",98.687321,3.575111,-0.39,61,57,38,103,k=>{
    circle(k,white,7,42,14);
    cupola(k,0,0,14,27,12,ink);
    for(const s of sides)for(const t of sides){
      hall(k,s*15,t*15,11,11,0,11,white,null,3);
      cupola(k,s*15,t*15,11,10,5,ink);
      k.box(green,s*15,9,t*20.6,11,.7,.4);
    }
    minaret(k,-27,17,36,white,5);
  },32)
];
