import * as S from '../../sulawesi-architecture.js';
import { circle, white, gold, green, cone } from '../../province-kit.js';

export const sites=[
  {id:'mtqKendari',name:'Tugu Religi Sultra',lon:122.517353,lat:-3.97567,h:100,zoom:185,pitch:22,
    outline:[[-38,-38,38,-38,38,38,-38,38]],draw:k=>{
      for(let i=0;i<5;i++)circle(k,i%2?gold:white,i+1,72-8*i,2);
      for(let i=0;i<4;i++){
        const a=i*Math.PI/2,x=Math.sin(a),z=Math.cos(a);
        k.beam(white,[18*x,5,18*z],[3*x,76,3*z],3);
        k.beam(gold,[21*x,5,21*z],[6*x,76,6*z],.75);
      }
      circle(k,green,76,17,5);
      circle(k,white,79,20,1);
      k.shape(cone,gold,0,89,0,14,21,14);
      k.text('MTQ',0,7,20,13);
    }},
  S.site("telukKendari","Jembatan Teluk Kendari",122.58701,-3.97756,1.813,870,24,80,460,k=>{
    S.crossing(k,868,20,200,20,'bay');
  },20),
  S.site("alamKendari","Masjid Al-Alam Kendari",122.544555,-3.978021,2.75,70,65,48,114,k=>{
    for(let i=-3;i<=3;i++)for(const s of S.sides){
      S.circle(k,S.slate,1,1.6,3,i*10,s*30);
      S.circle(k,S.slate,1,1.6,3,s*33,i*9);
    }
    k.box(S.white,0,2,0,70,1.5,65);
    S.arcade(k,48,45,15,S.sea);
    S.cupola(k,0,0,16,32,16,S.gold);
    for(const s of S.sides)for(const t of S.sides){
      S.minaret(k,s*29,t*27,47,S.sea,6);
      for(let i=0;i<5;i++)S.circle(k,S.sea,7+i*3,4.3,1.1,s*29,t*27);
    }
  },30),
  S.site("kautsarKendari","Masjid Agung Al-Kautsar Kendari",122.516659,-3.965985,-0.41,58,58,39,92,k=>{
    S.arcade(k,50,49,13,S.green);
    S.cupola(k,0,0,14,28,15,S.gold);
    for(const s of S.sides)for(const t of S.sides)S.cupola(k,19*s,19*t,14,10,5,S.green);
    S.minaret(k,-26,24,39,S.green,5);
  },30),
  S.site("museumSultra","Museum Negeri Sulawesi Tenggara",122.517741,-3.977189,1.15,25,20,15,40,k=>{
    S.stilt(k,0,0,22,17,5,S.wood,S.teak,2);
    S.gable(k,0,6,7,14,13,7,S.wood,S.red);
    S.stairs(k,0,11,6,2,7);
  },30)
];
