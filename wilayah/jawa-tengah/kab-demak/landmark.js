import { hipped, row, spot, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    demakAgung:[420802.7,78858.67,1.3723,62.3,47,22,[[3,-10,2.9,-23.5,-31.1,-23.5,-31,23.5,4.7,23.5,4.6,2.3,31.1,2.3,31.1,-10]]],
    demakMenara:[420833,78889,1.3723,11.4,11.4,24,[[-5.7,5.7,5.7,5.7,5.7,-5.7,-5.7,-5.7]]]
  };
}

export function rows({ plans, group, pi, white, stone, dark, glass, shingle, wood, steel, silver, octa, onion, tier, mustaka }){
  // Great Mosque of Demak: a wide tiled hall under three roofs, the porch in front
  // and the iron minaret of 1932 on the square.
  function demak(k,p){
    const {box}=k,c=-13.1;
    box(stone,c,.3,0,36,.6,47);
    box(white,c,2.7,-7.6,32,4.4,29);
    row(k,wall(c,6.9,0,31),5,.6,2.1,3.2,{color:wood,trim:0x8fa89a});
    for(const s of [-1,1])row(k,wall(c+s*16,-7.6,s*pi/2,28),6,1.4,1.5,2.2,{color:wood,trim:0x8fa89a});
    row(k,wall(c,-22.1,pi,31),6,1.4,1.5,2.2,{color:wood,trim:0x8fa89a});
    for(let i=0;i<=8;i++)for(const v of [22.3,15.5])if(v>20||i%2===0){
      const u=c-16.8+i*4.2;
      box(white,u,2.6,v,.55,4.2,.55);box(dark,u,1.1,v,.7,1.1,.7);
    }
    for(const s of [-1,1])for(let i=0;i<9;i++)box(white,c+s*16.9,2.6,-21.5+i*4.7,.45,4.2,.45);
    // Lower roof of porch and hall in one sweep, then the two upper roofs.
    tier(k,c,0,37.4,49,4.9,16,20,11.1,shingle,0xd9d5b8);
    box(dark,c,11.2,0,16.2,.36,20.2);
    box(wood,c,11.8,-1.5,14.4,1.2,14.4);
    tier(k,c,-1.5,16.6,16.6,12.1,8.6,8.6,16,shingle);
    box(wood,c,16.4,-1.5,7.9,1.2,7.9);
    if(k.detail)for(let i=0;i<4;i++)row(k,wall(c+Math.sin(i*pi/2)*3.95,-1.5+Math.cos(i*pi/2)*3.95,i*pi/2,7.6),5,16.05,.9,.7,{color:0xa9c0b4});
    tier(k,c,-1.5,10.6,10.6,16.9,.6,.6,21.6,shingle);
    mustaka(k,c,21.4,-1.5,1.1,2.5,0x8c5a34);
    // North wing.
    box(white,17.9,1.9,-3.8,26,3.8,11.6);
    hipped(k,17.9,-3.8,26,11.6,3.8,2.7,shingle,{over:.5});
    row(k,wall(17.9,2,0,26),7,1,1.6,2.1,{color:glass,trim:0xffffff});
    // Minaret: four lattice legs, stairs, a square canopy and an octagonal cabin.
    const [mx,mz]=plans.demakMenara,{x,z}=spot(p,mx,mz),leg=y=>2.6-.045*y;
    box(stone,x,.5,z,7.4,1,7.4);
    const corner=(i,y)=>[x+[-1,1,1,-1][i%4]*leg(y),y,z+[-1,-1,1,1][i%4]*leg(y)];
    const levels=[1,5,8.6,11.8,14.8,17.6];
    for(let i=0;i<4;i++)for(let j=0;j<5;j++){
      const a=levels[j],b=levels[j+1];
      k.beam(steel,corner(i,a),corner(i,b),.14);k.beam(steel,corner(i,b),corner(i+1,b),.09);
      if(k.detail){k.beam(steel,corner(i,a),corner(i+1,b),.07);k.beam(steel,corner(i+1,a),corner(i,b),.07);}
    }
    for(let j=0;j<5;j++)k.beam(0x6e7a7c,[x+(j%2?1.3:-1.3),levels[j],z],[x+(j%2?-1.3:1.3),levels[j+1],z],.3);
    for(const [y,w] of [[8.6,6.6],[17.6,6]]){
      box(0x7f8a8a,x,y,z,w,.25,w);
      for(let i=0;i<4;i++){const f=k.frame(x,z,i*pi/2);f(steel,0,y+1.1,w/2,w,.09,.09);if(k.detail)for(let j=0;j<9;j++)f(steel,(j/8-.5)*w,y+.6,w/2,.06,1,.06);}
    }
    tier(k,x,z,11,11,11.9,3,3,13,0x8a9292,0x5e686a);
    k.shape(octa,0x4d8a7c,x,19.2,z,3.9,3,3.9);
    for(let i=0;i<8;i++){const a=i*pi/4+pi/8;row(k,wall(x+Math.sin(a)*1.8,z+Math.cos(a)*1.8,a,1.4),1,18.2,.85,1.8,{color:glass});}
    k.shape(octa,0x6f7b7c,x,20.8,z,5.4,.3,5.4);k.shape(octa,0x5b9585,x,21.2,z,3.9,.6,3.9);
    k.shape(onion,silver,x,21.4,z,4.4,3,4.4);
    k.beam(0x7c4a34,[x,24.2,z],[x,26.3,z],.07);k.box(0x7c4a34,x+.25,25.9,z,.55,.12,.1);
  }

  return [
    {group,id:'demakAgung',name:'Masjid Agung Demak',kind:'culture',h:27,parts:['demakMenara'],pad:4,draw:demak,view:{zoom:90,bearing:88,pitch:18}}
  ];
}
