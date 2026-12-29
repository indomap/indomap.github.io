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
    }}
];
