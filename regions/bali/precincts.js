import { bale,gate,meru,shrine,terrace,grotto,drum,oval,stone,water,ivory,thatch,gold } from './architecture.js';

export function baths(k){
  for(const s of [-1,1]){
    k.box(stone,16*s,.45,6,31,.9,15);
    k.box(water,16*s,.95,6,29,.1,13);
    for(let i=-6;i<=6;i++){
      k.box(stone,16*s+i*2,1.5,-1,1,2,1);
      k.beam(0xb1eeef,[16*s+i*2,2,-.5],[16*s+i*2,1,1],.11);
    }
    bale(k,16*s,-12,20,11,0,thatch);
  }
  gate(k,0,18,10);
}
export function cliff(k){
  k.box(0x736957,0,7,-4,53,14,7);
  for(let i=-2;i<=2;i++){
    shrine(k,i*10,0,13);
    k.box(0x241e17,i*10,2,2.9,2,4,.5);
  }
}
export function zoo(k){
  bale(k,0,0,23,10);
  for(const s of [-1,1]){
    gate(k,14*s,3,9);
    k.tree(s*19,-4,11);
  }
  k.text('BALI ZOO',0,5,5.3,12);
}
export function safari(k){
  for(const s of [-1,1]){
    bale(k,16*s,0,18,14,0,thatch);
    k.tree(26*s,-8,13);
  }
  gate(k,0,4,13,7,stone);
  k.text('BALI SAFARI',0,9,5,15);
}
export function lakeTemple(k){
  for(const [x,z,w,d] of [[0,0,26,23],[4,-24,16,14]]){
    k.shape(drum,stone,x,.7,z,w,2,d);
    k.shape(drum,0x829742,x,1.8,z,w-1,.4,d-1);
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16,u=x+(w/2-1)*Math.sin(a),v=z+(d/2-1)*Math.cos(a);
      k.box(0x48632d,u,2.23,v,1.3,.62,w*.102,-a);
      if(k.detail)k.shape(oval,i%3?0xeb9831:0xc8483b,u,2.6,v,.56,.32,.56);
    }
  }
  for(const s of [-1,1]){
    k.box(stone,s*8.7,2.6,0,.6,1.2,12);
    k.box(stone,0,2.6,s*6,18,1.2,.6);
    for(const t of [-1,1])shrine(k,s*8,t*6,5);
  }
  meru(k,0,0,11,2);
  meru(k,4,-24,3,2);
  bale(k,-8,2,4,4,2,thatch);
  bale(k,7,3,4,4,2,thatch);
}
export function hero(k){
  terrace(k,0,0,27,27,1);
  shrine(k,0,0,19);
  for(const s of [-1,1])for(const t of [-1,1])shrine(k,s*10,t*10,6);
}
export function motherTemple(k){
  for(const [z,d,h,w] of [[44,42,1,98],[4,38,7,90],[-39,48,12,82]]){
    terrace(k,0,z,w,d,h);
    k.box(0x897765,0,h+.13,z,w-.6,.08,d-.6);
    for(const s of [-1,1]){
      k.box(0x554b40,s*(w/4+3),h+2.1,z+d/2,w/2-5,.48,1.5);
      for(const t of [-1,1]){
        const x=s*(w/2-10),v=z+t*(d/2-7);
        bale(k,x,v,10,6,h,thatch);
        if(k.detail)shrine(k,x-s*9,v,h+6);
      }
    }
    for(const side of [-1,1]){
      k.box(stone,side*w/2,h+1,z,1,2,d);
      k.box(0x923f25,side*(w/4+3),h+1,z+d/2,w/2-6,2,1);
      bale(k,side*(w/2-10),z,13,9,h,thatch);
    }
  }
  for(const [front,y,rise] of [[43,1,6],[5,7,5]]){
    for(let i=0;i<30;i++){
      const h=(i+1)*rise/30,z=front-(i+.5)*2/3;
      k.box(0x887c6d,0,y+h/2,z,10,h,.7);
      for(const s of [-1,1])k.box(stone,5*s,y+h+.44,z,.8,1,.74);
    }
    gate(k,0,front-20,y+rise+11,6,stone);
  }
  meru(k,0,-49,11,12);
  for(const s of [-1,1]){
    meru(k,s*15,-48,9,12);
    meru(k,s*28,-51,7,12);
    meru(k,s*15,-28,5,12);
    meru(k,s*20,2,7,7);
    for(let i=0;i<5;i++)k.tree(s*(14+i*6),56,8+i%3);
  }
}
export function heaven(k){
  for(let j=0;j<10;j++)k.box(stone,0,.12+j*.17,13-j,21-j,.25,1.1);
  terrace(k,0,-4,16,16,1.8);
  gate(k,0,0,17,4,stone);
}
export function waterPalace(k){
  k.box(water,0,.3,0,108,.6,66);
  k.box(ivory,0,1,0,108,.6,5);
  for(let i=-12;i<=12;i++)for(const s of [-1,1])k.box(ivory,i*4,2,s*2.5,.4,2,.4);
  terrace(k,0,0,34,22,1.6);
  k.box(ivory,0,4,0,26,5,13);
  for(let i=-4;i<=4;i++)k.box(0x416153,i*2.7,4,6.6,1.6,3,.3);
  bale(k,0,0,29,15,1.7);
}
export function justice(k){
  k.box(water,0,.35,0,58,.6,46);
  terrace(k,0,0,30,18,2);
  bale(k,0,0,27,15,2,thatch);
  k.box(stone,0,1,15,5,2,15);
  gate(k,0,20,6,2);
}
export function batCave(k){
  grotto(k);
  for(const s of [-1,1])meru(k,12*s,8,5);
  gate(k,0,16,10);
}
export function village(k){
  k.box(0xc5aa88,0,.2,0,5,.4,82);
  for(const s of [-1,1])for(let i=-2;i<=2;i++){
    bale(k,s*14,i*16,12,9,0,thatch);
    gate(k,s*6,i*16,5,1.6);
    k.tree(s*5,i*16+5,6);
  }
}
export function stupa(k){
  for(let j=0;j<4;j++)terrace(k,0,0,42-j*7,42-j*7,1+j*1.4);
  k.shape(oval,stone,0,6,0,13,14,13);
  k.shape(drum,gold,0,15,0,1,7,1);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    k.shape(oval,stone,14*Math.cos(a),4,14*Math.sin(a),4,6,4);
  }
}
