import * as N from '../../eastern-sites.js';
import { circle, white, wood, red, slate, roof, poles } from '../../province-kit.js';
import { wall, stone, cream } from '../../eastern-architecture.js';

export const sites=[
  {id:'belgica',name:'Benteng Belgica',lon:129.8988568,lat:-4.5261413,h:18,zoom:176,pitch:49,
    outline:[[-62,-62,62,-62,62,62,-62,62]],draw:k=>{
      const points=(r,i)=>[Math.sin(i*Math.PI*.4)*r,Math.cos(i*Math.PI*.4)*r];
      for(let i=0;i<5;i++){
        const [x,z]=points(31,i),[a,b]=points(31,i+1);
        wall(k,x,z,a,b,10,9);
        const facade=k.frame((x+a)/2,(z+b)/2,Math.atan2(z-b,a-x));
        for(let j=-2;j<=2;j++){
          facade(wood,j*5,2.4,-4.54,2.6,4.8,.2);
          facade(cream,j*5,5,-4.65,3,.4,.4);
        }
        const [u,v]=points(46,i),[p,q]=points(46,i+1);
        wall(k,u,v,p,q,5,5);
        k.box(stone,u,2.7,v,17,5.4,17,i*Math.PI*.4+Math.PI/4);
        circle(k,cream,12,8,10,x,z);
        circle(k,stone,16.5,9,.8,x,z);
        for(let j=0;j<8;j++){
          const f=k.frame(x,z,j*Math.PI/4);
          f(cream,0,17,4,1.75,1.4,1);
          f(slate,0,13,4,.65,2,.18);
        }
      }
      poles(k,0,0,12);
    }},
  {id:'amsterdamHila',name:'Benteng Amsterdam',lon:128.0831669,lat:-3.5826386,h:16,zoom:48,pitch:29,angle:0.55851,
    outline:[[-12.5,-12.5,12.5,-12.5,12.5,12.5,-12.5,12.5]],draw:k=>{
      k.box(stone,0,2,0,17,4,17);
      k.box(white,0,7,0,16,8,16);
      k.shape(roof,red,0,13.5,0,19,5,19);
      for(let i=0;i<4;i++){
        const f=k.frame(0,0,i*Math.PI/2);
        for(let j=-1;j<=1;j++){
          f(slate,j*4,2,8.5,.55,1.5,.15);
          f(wood,j*4,8,8,1.6,2.8,.18);
          f(cream,j*4,6.5,8,2.1,.25,.5);
        }
      }
      k.box(wood,0,1.8,8.6,2.7,3.6,.3);
    }},
  N.site("wapauwe","Masjid Tua Wapauwe",128.084204,-3.585192,0.06,21,15,11,33,k=>{
    N.hall(k,-3,0,10,10,0,3,N.cream,null,3);
    N.tier(k,-3,0,3,13,13,4,N.wood,N.bronze);
    N.tier(k,-3,0,6,7,7,4,N.bronze,N.wood);
    k.box(N.wood,-3,10,0,.4,2,.4);
    N.hall(k,5,0,6,9,0,2.8,N.wood,N.bronze,2);
  },30),
  {...N.site("duurstede","Benteng Duurstede",128.6588015,-3.5753415,0,91,162,15,190,k=>{
    N.rampart(k,[
      [-16,-42],[-11,-40],[-33,-5],[-24,36],[-27,36],[-27,42],[-25,48],
      [-21,54],[-15,58],[-9,60],[-2,60],[5,58],[10,54],[14,49],
      [16,42],[12,40],[33,5],[29,-15],[25,-34],[30,-34],[30,-37],
      [30,-40],[29,-44],[28,-47],[26,-50],[24,-53],[21,-55],[18,-57],
      [15,-59],[11,-60],[8,-60],[4,-60],[0,-59],[-4,-58],[-7,-55],
      [-10,-53],[-13,-50],[-15,-46],[-16,-42]
    ],10.4,3,7.4);
    N.hall(k,0,9,24,10,7.4,4,N.cream,N.red,5);
    // White gate above the stone approach on the landward side.
    for(let j=0;j<22;j++){
      const h=(22-j)*.34;
      k.box(stone,3,h/2,-61-j*.81,7,h,.86);
      for(const s of N.sides)k.box(cream,3+s*3.5,h/2+.45,-61-j*.81,.6,h+.9,.86);
    }
    k.box(slate,3,9,-61.6,4,3.3,.3);
    for(const s of N.sides){
      k.box(white,3+s*2.45,9.4,-61.5,1.6,4.3,2.7);
      k.beam(slate,[3+s*3.5,8.5,-61],[3+s*3.5,1.4,-78],.1);
      k.beam(white,[3+s*3.5,11.6,-63],[3,13.4,-63],.25);
    }
    k.box(white,3,11.5,-61.5,7,1.3,3);
    N.skin(k,white,(u,v)=>[3+1.75*u*(1-v),12.1+.65*(v+1),-62.9],1,1);
    for(let j=0;j<10;j++){
      const a=j*Math.PI/10,b=a+Math.PI/10;
      k.beam(cream,[3+1.8*Math.cos(a),9.4+1.8*Math.sin(a),-63],
        [3+1.8*Math.cos(b),9.4+1.8*Math.sin(b),-63],.35);
    }
    for(const x of [-16,16])for(let j=0;j<3;j++){
      k.box(wood,x,8,12*j-16,3,1.5,2);
      k.beam(N.ink,[x,9,12*j-16],[x+Math.sign(x)*4,9.6,12*j-16],.4);
    }
  },34),bearing:173},
  N.site("nassauBanda","Benteng Nassau",129.897625,-4.52808,0,162,148,6,256,k=>{
    N.rampart(k,[
      [-9,-37],[-20,-41],[-13,-60],[-40,-72],[-50,-46],[-38,-38],[-55,6],
      [-68,1],[-79,25],[-50,35],[-45,24],[17,48],[13,60],[40,72],
      [49,43],[36,38],[50,0],[65,6],[79,-25],[48,-34],[41,-18],
      [23,-24],[-9,-37]
    ],4.4,3);
    N.wall(k,-22,-13,18,-13,3,2);
  },51),
  N.site("hattaBanda","Rumah Pengasingan Bung Hatta",129.899773,-4.527364,0,25,28,8,44,k=>{
    N.hall(k,0,5,19,10,0,4.5,N.white,N.red,5);
    N.hall(k,-7,-7,6,8,0,3,N.cream,N.red,2);
    for(const x of [0,9])for(const z of [-11,-4])k.box(N.wood,x,2,z,.25,4,.25);
    N.tier(k,4.5,-7.5,4,12,10,3,N.red,N.wood);
    for(const x of [2,6])for(const z of [-9,-7,-5])k.box(N.wood,x,.8,z,3,.3,.9);
  },30),
  N.site("baileoPiliana","Baileo Negeri Piliana",129.54902,-3.270448,0.39,10,9,8,19,k=>{
    k.box(N.wood,0,1,0,8,.45,6);
    for(const s of N.sides)for(const x of [-3,-1,1,3])k.box(N.wood,x,2,2.5*s,.3,4,.3);
    N.tier(k,0,0,4,10,8,4,N.bronze,N.wood);
  },32),
  N.site("pamahanunusa","Tugu Pamahanunusa",128.960156,-3.305362,0,15,15,15,36,k=>{
    N.memorial(k,15,N.white);
  },32)
];
