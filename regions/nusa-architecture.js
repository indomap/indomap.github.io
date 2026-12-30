import { site as preset, skin, hall, sides, ink } from './sumatra-architecture.js';
import { wood, white, cupola, minaret, stairs } from './borneo-kit.js';
export * from './sulawesi-architecture.js';
export { meru, gate, court, bale, terrace, water, brick, tile, thatch } from './bali/architecture.js';

export function site(id,name,lon,lat,angle,w,d,h,zoom,draw,pitch){
  return {...preset(id,name,lon,lat,angle,w,d,h,zoom,draw,pitch),w,d};
}

export const straw=0x926440,palm=0x604434,sand=0xd8b883;

// Swept thatch rising from the veranda to a narrow ridge on Sumba.
export function uma(k,x,z,w,h,c=palm){
  for(const s of sides)for(let i=-1;i<=1;i++)
    k.box(wood,x+i*w*.32,1,z+s*w*.28,.44,2,.44);
  k.box(wood,x,2,z,w*.85,.4,w*.75);
  k.box(straw,x,3.1,z,w*.66,2.2,w*.56);
  k.box(ink,x,3,z+w*.28,1.3,2,.2);
  for(const s of sides)for(const end of [false,true]){
    skin(k,c,(u,v)=>{
      const t=(v+1)/2,r=(1-t)**5;
      const a=w*(.19+.37*r),b=w*(.014+.47*r+.12*(1-t));
      return [x+a*(end?s:u),3.6+(h-3.6)*t,z+b*(end?u:s)];
    },1,10);
  }
  k.box(straw,x,h,z,w*.43,.38,.55);
  for(const s of sides)k.beam(wood,[x+s*w*.13,h-.5,z],[x+s*w*.23,h+.8,z],.18);
}

// Curved bell-shaped gable of a Sasak rice barn.
export function lumbung(k,x,z){
  for(const s of sides)for(const t of sides)k.box(wood,x+s*1.6,1.6,z+t*1.9,.34,3.2,.34);
  k.box(wood,x,2.7,z,4.8,.35,5.4);
  const arch=u=>3+5*Math.pow(Math.cos(u*Math.PI/2),2.4);
  skin(k,straw,(u,v)=>[x+u*3.8,arch(u),z+v*3.4],20,1);
  for(const s of sides)skin(k,sand,(u,v)=>[x+u*3.8,3+(arch(u)-3)*(1+v)/2,z+s*2.85],20,1);
  k.box(wood,x,4.35,z+2.9,1.3,1.8,.2);
}

export function gallery(k,w,d,h,paint,tiles,bays){
  hall(k,0,-d*.1,w-3,d*.62,1,h,paint,tiles,bays);
  for(const s of sides)for(let i=1;i<=3;i++)
    k.box(paint,s*w*.113*i,h/2+1,d*.31,.52,h,.52);
  k.box(white,0,.55,d*.27,w*.8,1.1,d*.19);
  k.box(tiles,0,h+1,d*.27,w*.82,.56,d*.22);
  stairs(k,0,d*.37,w*.19,1,4);
}

export function mosque(k,w,h,c,trim,towers){
  const y=h*.42;
  hall(k,0,0,w*.73,w*.69,0,y,white,null,9);
  k.box(trim,0,y,0,w*.78,.85,w*.74);
  cupola(k,0,0,y,w*.39,h*.29,c);
  for(const s of sides){
    for(const t of sides){
      cupola(k,s*w*.28,t*w*.26,y,w*.13,h*.11,c);
      if(towers===4||t===1&&towers===2||s===1&&t===1&&towers===1)
        minaret(k,s*w*.43,t*w*.43,h,trim,w*.09);
    }
    for(let i=0;i<7;i++){
      const x=(i-3)*w*.104;
      k.box(trim,x,y*.42,s*w*.37,w*.026,y*.84,w*.06);
      k.box(trim,x,y*.82,s*w*.37,w*.11,.75,w*.065);
    }
  }
}
