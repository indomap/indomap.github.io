import { drum,oval,shrine,stone,brick,ivory,gold,terrace,gate } from './architecture.js';

export function garuda(k){
  const patina=0x397875,light=0x68a193,deep=0x215450;
  const body=(c,x,y,z,w,h,d)=>k.shape(oval,c,x,y,z,w,h,d);
  // Plinth, entrance colonnade and limestone steps.
  k.box(0xd9c8ab,0,21,0,60,42,45);
  for(let j=0;j<5;j++){
    k.box(stone,0,6+j*8,0,61,3,46);
    for(let i=-6;i<=6;i++)k.box(0xad8761,i*4.6,6+j*8,23,1,4,1.2);
  }
  for(let i=0;i<10;i++)k.box(ivory,0,.5+i,32-i,24,1,2);
  k.box(brick,0,43,0,63,3,48);
  body(deep,0,54,0,48,23,38);
  body(patina,0,66,3,32,37,32);
  // Layered flight feathers arch behind Wisnu on both sides.
  for(const s of [-1,1]){
    for(let i=0;i<10;i++){
      const x=s*(22+i*2.2),y=110-i*4.4;
      k.beam(i%2?patina:light,[s*10,58,-3],[x,y,-11+i*1.6],3.3);
      k.beam(deep,[s*12,52,4],[x,y-6,-8+i*1.6],2);
      k.beam(light,[x,y,-11+i*1.6],[x+s*1.8,y+5,-13+i*1.6],1.3);
    }
    body(patina,s*13,66,12,12,24,14);
    k.beam(gold,[s*4,74,8],[s*14,66,18],1.5);
    k.beam(patina,[s*7,92,0],[s*13,83,6],3);
    k.beam(light,[s*13,83,6],[s*6,83,10],2.5);
    body(gold,s*8,92,1,6,5,8);
  }
  // Garuda's eyes and hooked bill.
  body(light,0,73,19,22,20,21);
  body(gold,0,72,29,12,7,15);
  k.beam(gold,[0,72,35],[0,66,34],2.3);
  for(const s of [-1,1]){
    body(ivory,s*6,76,26,4,3,3);
    body(deep,s*6,76,27.6,1.6,2,1);
    k.beam(gold,[s*2,79,27],[s*12,82,20],1.4);
  }
  body(patina,0,87,0,19,27,15);
  body(light,0,101,2,12,14,12);
  body(light,0,101,8,2,3,2);
  for(let i=0;i<6;i++){
    const w=15-i*2;
    k.shape(drum,i%2?patina:gold,0,107+i*2.5,1,w,2.6,w);
  }
  k.shape(oval,gold,0,122,1,3,4,3);
}
export function bajra(k){
  k.shape(drum,0x408c85,0,.4,0,78,.6,78);
  for(let i=0;i<4;i++)terrace(k,0,0,51-i*6,51-i*6,2+i*2);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    shrine(k,Math.sin(a)*20,Math.cos(a)*20,16);
    k.box(0xb2a68d,Math.sin(a)*31,1,Math.cos(a)*31,4,1,17,a);
  }
  for(let i=0;i<12;i++){
    const w=26-1.9*i;
    k.shape(drum,i%2?stone:0x363333,0,9+2.9*i,0,w,3,w);
  }
  k.shape(drum,gold,0,43,0,1,5,1);
}
export function memorial(k){
  terrace(k,0,0,15,12,1.2);
  gate(k,0,0,9,5,stone);
  k.box(0x272931,0,3,0,5,5,.8);
  for(let i=0;i<12;i++)k.box(ivory,0,1.5+i*.26,.43,4,.05,.06);
  k.shape(oval,gold,0,6,0,3,2,1);
}
export function fighters(k){
  k.shape(drum,stone,0,1,0,10,2,10);
  for(const x of [-2,0,2]){
    const h=x?5:7;
    k.beam(0x433e36,[x,2,0],[x,h,0],.74);
    k.shape(oval,stone,x,h+.6,0,1.4,1.6,1.4);
    k.beam(stone,[x,h-1,0],[x+1.3,h+1,.4],.32);
    k.beam(gold,[x+1,h,.4],[x+2,h+3,.4],.11);
  }
}
export function dolphin(k){
  k.shape(drum,stone,0,2,0,3,4,3);
  const c=0x456579;
  k.shape(oval,c,0,5,0,4,1.5,1.3);
  k.shape(oval,c,2,5.1,0,1.5,.46,.52);
  k.beam(c,[-1,5,0],[-3,4,0],.37);
  k.beam(c,[0,5,0],[-.6,6.5,0],.25);
  for(const s of [-1,1])k.beam(c,[-3,4,0],[-3.6,4,s*.9],.2);
}
