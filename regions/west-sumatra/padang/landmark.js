import { site, minaret, wood, white, gold, sides, skin, hall, stairs, gonjong, palace } from '../../sumatra-architecture.js';

export const sites=[
  site("masjidSumbar","Masjid Raya Syekh Ahmad Khatib Al-Minangkabawi",100.362621,-0.924232,-0.4,121,116,86,195,k=>{
    for(let i=0;i<3;i++)k.box(white,0,2+i*4,0,102-i*5,4,102-i*5);
    k.box(wood,0,18,0,88,13,88);
    for(const s of sides)for(let i=-20;i<=20;i++){
      const x=i*2.14,h=12+16*(x/44)**4;
      for(const t of sides){
        k.box(i%2?wood:gold,x,12+h/2,s*44,1.5,h,.75);
        k.box(i%2?wood:gold,s*44,12+h/2,x,.75,h,1.5);
      }
    }
    skin(k,0x573228,(u,v)=>[u*51,25+18*(u*v)**4+6*(1-u*u)*(1-v*v),v*51],32,32);
    minaret(k,-54,43,85,0x855434,8);
    stairs(k,0,51,32,12,32);
  },32),
  site("adityawarman","Museum Adityawarman",100.355861,-0.955016,0.11,81,31,21,112,k=>{
    palace(k,72,18,5);
    for(const s of sides){
      hall(k,s*31,10,9,10,2,5,wood,null,3);
      gonjong(k,s*31,10,7,14,13,7);
    }
  },32)
];
