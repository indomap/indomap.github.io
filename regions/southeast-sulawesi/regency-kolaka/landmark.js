import * as S from '../../sulawesi-architecture.js';
export const sites=[
  S.site("agungKolaka","Masjid Agung Kolaka",121.591725,-4.059377,1.19,68,66,41,107,k=>{
    S.prayerHall(k,S.gold,54,53,41);
    for(const s of S.sides)S.cupola(k,s*19,-19,12,9,5,S.green);
  },30),
  S.site("kakaoKolaka","Tugu Kakao Kolaka",121.587733,-4.055671,0,10,10,10,24,k=>{
    S.circle(k,S.slate,.5,7,1);
    S.circle(k,S.white,2,4,2);
    for(let j=0;j<10;j++){
      const a=j*Math.PI/5;
      k.shape(S.globe,j%2?0xcb6230:0xe49532,1.3*Math.sin(a),5.7,1.3*Math.cos(a),1.4,5.7,1.4);
    }
    S.circle(k,S.wood,8.6,.6,2.2);
    for(const s of S.sides)k.shape(S.globe,S.green,s,8.7,0,3,.6,1.5,s*.4);
  },20),
  S.site("geloraKolaka","Stadion Gelora Kolaka",121.632144,-4.076548,-0.88,225,128,19,356,k=>{
    S.stadium(k,219,127,19,S.sea,.66,true);
  },48)
];
