import {circle,white,gold,wood,red,roof,arcade,cupola,minaret} from './province-kit.js';

export function stadium(k,paint,canopy){
  const grass=0x61964b;
  k.box(0xa96446,0,.25,0,95,.5,119);
  for(const s of [-1,1])circle(k,0xa96446,.25,94,.5,0,s*42);
  for(let j=-5;j<=5;j++)k.box(j%2?grass:0x70a450,0,.52,j*9,65,.09,9);
  for(const s of [-1,1]){
    k.box(white,s*32,.6,0,.22,.1,98);
    k.box(white,0,.6,s*49,64,.1,.22);
    k.box(white,0,.6,s*33,40,.1,.22);
    for(const t of [-1,1]){
      k.box(white,t*20,.6,s*41,.22,.1,16);
      k.box(white,t*3.7,1.8,s*49,.2,2.5,.2);
      k.beam(white,[t*46,0,s*54],[t*46,26,s*54],.5);
      k.box(white,t*46,26,s*54,7,3,1);
    }
    k.box(white,0,3,s*49,7.6,.2,.2);
    for(let i=0;i<7;i++)k.box(i%2?paint:white,s*(45+2*i),1+i*.65,0,2.1,2+i*1.3,95);
    for(let i=-4;i<=4;i++)k.box(white,s*57,8,i*10,1,16,1);
    if(s===-1||canopy)k.box(canopy||white,s*51,16,0,19,1.5,94);
  }
  k.box(white,0,.6,0,64,.1,.22);
  circle(k,white,.63,18,.08);circle(k,grass,.69,17.5,.06);
}

export function prayerHall(k,color,w,d,tower){
  arcade(k,w,d,11,color);
  cupola(k,0,0,12,w*.57,w*.24,color);
  for(const s of [-1,1]){
    minaret(k,s*(w/2+2),-d/2,tower,color,4);
    cupola(k,s*w*.36,d*.36,12,7,3,gold);
  }
}

export function stiltHouse(k,w,d,levels,paint){
  for(let i=-3;i<=3;i++)for(const s of [-1,0,1])k.box(wood,i*w/7,1.7,s*d*.4,.5,3.4,.5);
  for(let i=0;i<levels;i++){
    const y=3+i*3.8,b=w-4*i;
    k.box(wood,0,y,0,b,.5,d);
    k.box(paint,0,y+2,0,b-1,3.7,d-2);
    for(let j=-3;j<=3;j++)for(const s of [-1,1]){
      k.box(0x253f41,j*b/8,y+2,s*(d/2-.96),b/17,1.9,.2);
      k.box(gold,j*b/8,y+.8,s*(d/2-.9),b/15,.2,.3);
    }
    k.shape(roof,i===levels-1?red:wood,0,y+5,0,b+3,3.7,d+2);
  }
  for(const s of [-1,1])for(let i=0;i<10;i++)k.box(wood,s*w*.31,.15*(i+1),d/2+4-i*.42,2,.3*(i+1),.48);
}
