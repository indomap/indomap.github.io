import { hall, bale, wood, white, ink, sand, thatch, tile } from '../../nusa-architecture.js';
import { wordmark } from '../../../src/models/state-companies/kit.js';

function pool(k,x,z,w,d){
  k.box(0xdec79d,x,.29,z,w+4,.58,d+4);
  k.box(0x289eb8,x,.63,z,w,.14,d);
  for(const s of [-1,1])for(let i=-2;i<=2;i++)
    k.box(white,x+i*w*.18,.82,z+s*(d/2+1),w*.1,.45,1.6);
}

export function pullman(k){
  // Local +z runs from the open lobby down the courtyard to the beach.
  k.box(sand,0,.15,3,9,.3,149);
  bale(k,0,-65,36,28,0,0x4d3833);
  wordmark(k,'PULLMAN',0,6,-79.4,2,Math.PI);
  for(const s of [-1,1]){
    const x=s*34;
    k.box(0xcbb393,x,9,-9,22,18,108);
    k.box(white,x,18.4,-9,24,.8,110);
    for(let floor=0;floor<5;floor++){
      const y=floor*3.6;
      for(const face of [-1,1]){
        const u=x+face*11;
        k.box(ink,u,y+1.87,-9,.34,2.95,107);
        k.box(white,u+face,y+.2,-9,2.8,.38,108);
        k.box(wood,u+face*2.3,y+1,-9,.22,.79,108);
        if(k.detail)for(let j=-9;j<=9;j++)k.box(white,u+face*1.2,y+1.8,-9+6*j,2.6,3.6,.24);
      }
    }
    for(let j=0;j<7;j++){
      const z=-58+16*j;
      hall(k,s*66,z,14,11,0,4,white,thatch,3);
      k.box(0x34a2ba,s*77,.34,z,5,.55,9);
      k.tree(s*55,z,8+j%3);
      k.tree(s*15,z+3,7+j%4);
    }
    bale(k,s*39,65,17,14,0,thatch);
    for(let i=0;i<7;i++)k.tree(s*(8+i*8),87+i%2*5,9);
  }
  bale(k,0,25,18,16,0,thatch);
  pool(k,0,64,47,18);
  pool(k,0,46,16,13);
}

export function paradise(k){
  hall(k,0,17,24,9,0,5,0xf4d6ab,tile,5);
  wordmark(k,'KUTA PARADISE',0,3.8,21.9,1.5);
  pool(k,0,-5,9,15);
  for(const s of [-1,1]){
    for(const z of [-16,-3])hall(k,s*14,z,10,9,0,4.3,white,tile,3);
    for(const z of [-20,6,20])k.tree(s*19,z,7);
    k.tree(s*8,5,5);
  }
}
