import * as K from '../../borneo-kit.js';
import { IcosahedronGeometry } from 'three';
import { cone,wood,red,green,gold,white } from '../../kalimantan.js';

const globe=new IcosahedronGeometry(.5,0);

// Jukung sit in staggered groups, leaving a lane through the market.
function market(k){
  const water=.6; // Same level as the water polygons in src/dki.js.
  for(let i=0;i<48;i++){
    const row=Math.floor(i/6),x=(i%6-2.5)*7.6+2*Math.cos(row),z=(row-3.5)*3.3+Math.sin(i*7)*.47+(row<4?-1:1);
    const a=Math.sin(i*17)*.23+(i%3===0?Math.PI:0),f=k.frame(x,z,a),paint=[green,red,0x317bc1,gold][i%4];
    f(wood,0,water+.19,0,5.3,.42,1.22);
    if(k.detail)for(const s of [-1,1])for(let j=0;j<4;j++)
      f(wood,s*(2.6+j*.24),water+.37+j*.1,0,.28,.5,1.2-j*.27);
    for(const s of [-1,1]){
      f(paint,0,water+.48,s*.58,5.3,.33,.13);
      f(wood,s*2.75,water+.45,0,.85,.55,.77);
      f(gold,s*3.18,water+.66,0,.22,.55,.25);
    }
    const pos=(u,v)=>[x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a)];
    const [u,v]=pos(-1.45,0);
    f(paint,-1.45,water+.79,0,.55,.86,.49);
    if(!k.detail){
      k.shape(cone,0xeac078,u,water+1.66,v,1.18,.56,1.18);
      f(gold,.65,water+.71,0,3.2,.54,.85);
      continue;
    }
    k.shape(globe,0xa86846,u,water+1.34,v,.43,.51,.43);
    k.shape(cone,0xeac078,u,water+1.66,v,1.18,.56,1.18);
    const [px,pz]=pos(-2.7,1.3);
    k.beam(wood,[u,water+1.2,v],[px,water+.08,pz],.055);
    for(let j=0;j<4;j++){
      const [p,q]=pos(-.5+j*.82,.1*Math.cos(j));
      k.shape(globe,0xc28148,p,water+.65,q,.84,.46,.95);
      k.shape(globe,[gold,green,red,white][(i+j)%4],p,water+.83,q,.7,.46,.8);
    }
  }
}
export const sites=[
  {id:'jukungLokBaintan',name:'Pasar Terapung Lok Baintan',alias:['Pasar Apung','Sungai Martapura'],kind:'market',lon:114.692023,lat:-3.296334,angle:-.58,h:3,zoom:82,pitch:34,draw:market,
    outline:[[-28,-17,28,-17,28,17,-28,17]]},
  K.site("karomah","Masjid Agung Al-Karomah",114.84855,-3.404951,-0.33,102,88,55,157,k=>{
    K.arcade(k,82,65,15,0xeacb91);
    K.onion(k,0,0,16,30,0x388591);
    for(const s of K.sides){
      K.onion(k,s*26,0,16,19,K.green);
      for(const t of K.sides)K.onion(k,s*32,t*25,16,11,0x406994);
    }
    K.minaret(k,46,35,55,K.gold,7);
  },30)
];
