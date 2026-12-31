import { skin, site, circle, roof, globe, white, slate, red, cream, sides } from '../../sumatra-architecture.js';

export const sites=[
  site("sibeaBea","Patung Yesus Bukit Sibea-bea",98.671947,2.550458,0,82,68,57,114,k=>{
    circle(k,0xc2b5a3,.4,64,.8);
    for(let i=0;i<28;i++){
      const a=i*Math.PI/14,f=k.frame(0,0,a);
      f(white,0,1.4,30,6.7,1.2,.45);
      if(i%2)k.tree(34*Math.sin(a),34*Math.cos(a),7);
    }
    circle(k,slate,2.5,22,5);
    circle(k,white,7,16,5);
    skin(k,white,(u,v)=>{
      const t=(v+1)/2,a=u*Math.PI,fold=Math.cos(15*a+1.8*t)*(.66-.33*t);
      const r=7.9-3.6*t+1.7*t**8+fold;
      return [r*Math.sin(a),9+34*t,r*.72*Math.cos(a)];
    },k.detail?80:36,8);
    k.shape(globe,white,0,42,0,13,10,9);
    k.shape(globe,white,0,50,0,7,9,7);
    const hair=0xc4bcad;
    k.shape(globe,hair,0,51,-1,7.4,9,6);
    k.shape(globe,hair,0,47.5,2,5,4.3,3.2);
    k.shape(globe,white,0,50,3.3,1.1,2.2,1.2);
    for(const s of sides){
      k.shape(globe,hair,s*3,49,-.2,2,8,4);
      k.beam(hair,[0,49,3.6],[s*1.8,48.4,3.1],.42);
      for(let i=0;i<4;i++){
        k.beam(hair,[s*(1+i*.59),53.4-i*.31,1.55],[s*(2.4+i*.46),45,1.7-i*.45],.62);
        k.beam(white,[s*(2+i),43,3.65-i*.45],[s*(i*.76),35-i,3.4],.56);
      }
      k.shape(globe,0x897c6e,s*1.22,50.9,3.16,1.2,.29,.32);
      if(k.detail)for(let i=0;i<5;i++)k.beam(white,[s*21,45,1.2+i*.38],[s*22,46.6-i*.13,1.2+i*.43],.25);
      skin(k,white,(u,v)=>{
        const t=(v+1)/2,a=u*Math.PI;
        return [s*(3+12*t),40+5*t+(4.5-t)*Math.cos(a),1+(3.6-1.1*t)*Math.sin(a)];
      },16,4);
    }
    for(const s of sides){
      k.shape(globe,white,s*15,45,1,3,6,4);
      k.beam(white,[s*15,45,1],[s*21,45,2],1.3);
      k.shape(globe,white,s*21,45,2,3,4,2);

    }
  },18),
  site("teleSamosir","Menara Pandang Tele",98.639828,2.552013,0.3,16,16,22,37,k=>{
    for(let i=0;i<4;i++){
      k.box(white,0,i*4.3,0,10,.6,10);
      k.box(cream,0,i*4.3+2,0,4,4,4);
      for(const s of sides)for(const t of sides)k.box(red,s*4,2+i*4.3,t*4,.4,4.3,.4);
      for(const s of sides)k.box(white,0,i*4.3+1,s*5,10,.25,.25);
    }
    k.shape(roof,red,0,19,0,12,4,12);
  },32)
];
