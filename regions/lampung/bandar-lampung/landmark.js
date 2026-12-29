import { site, circle, minaret, arcade, roof, globe, white, gold, sides } from '../../sumatra-architecture.js';

export const sites=[
  site("gajahLampung","Tugu Adipura · Bundaran Gajah",105.258204,-5.422286,0,32,32,11,53,k=>{
    circle(k,white,.5,30,1);
    circle(k,0x4099b6,1,28,.2);
    circle(k,0x677657,2,18,2);
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2,x=Math.sin(a),z=Math.cos(a),c=0x59605f;
      k.shape(globe,c,6*x,4.5,6*z,3.6,3.5,6,a);
      k.shape(globe,c,8.5*x,5.1,8.5*z,3.1,3,3,a);
      k.beam(c,[9*x,5,9*z],[11*x,2,11*z],.42);
      for(const s of sides){
        k.shape(globe,c,8*x+s*z*1.6,5,8*z-s*x*1.6,2,2.7,.8,a);
        k.beam(white,[9*x+s*z,4,9*z-s*x],[11*x+s*z,4.3,11*z-s*x],.14);
        for(const t of sides)k.frame(0,0,a)(c,s,3,6+t*1.4,.9,3,.9);
      }
    }
    k.shape(globe,gold,0,7,0,5,5,5);
  },32),
  site("bakrieLampung","Masjid Raya Al Bakrie",105.259942,-5.421503,1.15,98,70,48,153,k=>{
    arcade(k,78,52,13,white);
    for(let i=-4;i<=4;i++){
      const h=17-2*Math.abs(i);
      k.shape(roof,gold,i*8,14+h/2,24,10,h,9);
    }
    k.shape(roof,0x4d6650,0,23,0,73,20,49);
    for(const s of sides)minaret(k,s*43,25,46,gold,5);
  },32)
];
