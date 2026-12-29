import { drum,oval,shrine,stone,ivory,gold,terrace,gate } from './architecture.js';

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
