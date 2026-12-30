import { skin } from '../../sumatra-architecture.js';
import { rise } from './profile.js';

// Western carriageway of the Merah Putih bridge, OSM way 374421859.
// The opposite carriageway runs about twelve metres to the east.
const route=[
  [77,719],[57,676],[31,620],[25,605],[20,586],[19,574],[19,562],
  [18,534],[20,501],[22,477],[26,439],[33,412],[42,377],[63,302],
  [84,226],[91,179],[92,147],[90,95],[84,50],[73,1],[60,-72],
  [49,-131],[36,-202],[27,-246],[20,-293],[16,-318],[8,-357],[2,-385],
  [-8,-425],[-20,-472],[-33,-523],[-41,-557],[-48,-585],[-52,-598],[-69,-649],
  [-81,-678],[-85,-690],[-92,-719]
];
export const deck=route.flatMap(([x,z])=>[x-7,z]).concat(route.slice().reverse().flatMap(([x,z])=>[x+19,z]));

export function bridge(k){
  const paint=0xb82f25,white=0xf8f1dc,concrete=0x9f9e97;
  const level=z=>.75+rise(-z);
  for(let i=1;i<route.length;i++){
    const [x,z]=route[i-1],[u,v]=route[i];
    const y=level(z),h=level(v);
    for(const side of [-1,1]){
      const a=x+6+side*6,b=u+6+side*6;
      skin(k,0x575a61,(p,q)=>{
        const t=(p+1)/2;
        return [a+(b-a)*t+6*q,y+(h-y)*t,z+(v-z)*t];
      },1,1);
      k.beam(white,[a+side*5.7,y+1,z],[b+side*5.7,h+1,v],.44);
    }
  }
  for(const s of [-1,1]){
    const z=s*75,x=79+.185*z;
    for(const t of [-1,1]){
      k.beam(concrete,[x+t*9,0,z],[x+t*9,36,z],2.8);
      k.beam(paint,[x+t*12,35,z],[x+t,89,z],2.2);
      for(let j=1;j<=8;j++)for(const dir of [-1,1]){
        const dz=dir*j*9;
        k.beam(white,[x+t*4,89-j*2.4,z],[x+dz*.185+t*11,37,z+dz],.21);
      }
    }
    k.box(concrete,x,33,z,29,4,6);
    k.box(paint,x,87,z,7,5,5);
  }
  for(const [x,z] of route)if(Math.abs(z)>155){
    const h=level(z);
    if(h<4)continue;
    k.box(concrete,x+6,h/2,z,5,h,4);
    k.box(concrete,x+6,h-2,z,22,3,4);
  }
}
