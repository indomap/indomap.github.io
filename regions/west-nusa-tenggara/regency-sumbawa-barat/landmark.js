import * as N from '../../nusa-architecture.js';

export const sites=[
  N.site("darussalamKSB","Masjid Agung Darussalam Taliwang",116.85129,-8.753395,1.32,110,110,55,174,k=>{
    // Two interlocking squares form the eight points of the prayer hall.
    for(const a of [0,Math.PI/4]){
      const frame=k.frame(0,0,a);
      frame(N.white,0,8,0,68,16,68);
      frame(N.gold,0,15,0,69,1,69);
      frame(N.green,0,16,0,71,1,71);
    }
    for(let i=0;i<8;i++){
      const f=k.frame(0,0,i*Math.PI/4);
      for(const s of N.sides)for(let j=0;j<4;j++){
        const x=s*(16.5+5*j);
        f(N.ink,x,8,34,3,9,.4);
        f(N.gold,x,10,34.3,3.2,.4,.5);
        f(N.white,x+2*s,8,35,.9,16,1);
      }
    }
    N.cupola(k,0,0,16,42,20,N.green);
    for(const [x,z] of [[28,0],[-28,0],[0,-28],[21,21],[-21,21]])N.cupola(k,x,z,16,13,7,N.green);
    for(const s of N.sides)N.minaret(k,s*42,38,55,N.green,7);
  },30)
];
