import { at, shrub } from '../../../src/models/bsd-landmarks.js';
import { hipped, row, spot, steps, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    linggarjati:[181473.5,77387.2,1.4994,25.6,25,12,[[-12.8,-12.5,12.8,-12.5,12.8,31,-12.8,31]]],
    linggarB:[181454.39,77384.02,1.4201,15.8,5.9,6,[[7.9,2.9,7.9,-2.9,-7.9,-2.9,-7.9,2.9]]],
    linggarC:[181447.73,77381.12,1.4188,11.8,5.6,6,[[5.9,-2.8,-5.9,-2.8,-5.9,2.8,5.9,2.8]]],
    linggarD:[181462.82,77366.52,3.0818,13.7,8.8,6,[[6.8,4.4,6.8,-4.4,2.9,-4.4,2.9,-.5,-6.8,-.5,-6.8,4.4]]]
  };
}

export function rows({ pi, white, drum, crb }){
  // Linggarjati: the white house of November 1946 on its stone plinth, with
  // green shutters, tiled hips and the pond in front of the steps.
  function linggar(k,p){
    const {box,detail}=k,stone=0x8d9088,shutter=0x4aa278,roof=0x8a4a35;
    const part=(x,z,w,d,h,r,y=1)=>{
      box(stone,x,.7,z,w+.3,1.4,d+.3);box(white,x,y+h/2,z,w,h,d);hipped(k,x,z,w,d,y+h,r,roof,{over:1.1,eave:0xe9e4d6});
    };
    part(.5,-1,18,20,4.8,4.6);part(-5,5.5,11,13,4.5,3.6);part(7.2,-5,11,10,4.5,3.4);part(-8,2,9,11,4.3,2.8);
    part(5,6,8,9,4.3,2.8);
    // Service wings behind the house.
    for(const [X,Z,a,w,d,e=0] of [[181454.39,77384.02,1.4201,15.2,5.3],[181447.73,77381.12,1.4188,11.2,5],[181462.82,77366.52,3.0818,13,4.4,2]]){
      const o=spot(p,X,Z,a),g=k.frame(o.x,o.z,o.yaw),[u,v]=at(o,0,e);
      g(white,0,1.7,e,w,3.4,d);g(stone,0,.5,e,w+.2,1,d+.2);hipped(k,u,v,w,d,3.4,1.9,roof,{yaw:o.yaw,over:.4,eave:0xe9e4d6});
      for(const s of [-1,1]){const [m,n]=at(o,0,e+s*d/2);row(k,wall(m,n,o.yaw+(s>0?0:pi),w),4,1.4,1.2,1.4,{color:shutter,trim:0xffffff});}
    }
    const open=(f,n,w)=>row(k,f,n,2.5,w,1.9,{color:shutter,trim:0xffffff});
    open(wall(-5,12,0,11),3,1.9);open(wall(5,10.5,0,8),2,2);open(wall(12.7,-5,pi/2,10),2,2);open(wall(9,6,pi/2,9),2,1.8);open(wall(-12.5,2,-pi/2,11),3,1.8);open(wall(-10.5,8,-pi/2,6),1,1.8);open(wall(.5,-11,pi,18),5,1.7);
    // Veranda and yellow steps in the corner between the wings.
    box(stone,.8,.65,14,25,1.3,4.6);box(0xcfcabd,.8,1.35,14,25,.12,4.6);
    if(detail)for(let i=0;i<=20;i++)if(i<7||i>9)box(0xdcd8cb,-11.6+i*1.24,1.8,16.1,.3,.8,.3);
    for(const [u,w] of [[-7.8,7.2],[6.4,13]])box(0xdcd8cb,u,2.25,16.1,w,.18,.45);
    row(k,wall(.5,9.2,0,3),1,1.4,2.2,3,{color:shutter,trim:0xffffff});
    steps(k,wall(-1.6,16.3,0,3),2.8,5,1.3,0,.5);box(0xd9a83a,-3.4,.9,17.4,.4,1.3,2.6);box(0xd9a83a,.2,.9,17.4,.4,1.3,2.6);
    // Oval pond, the path and the palms of the garden.
    k.shape(drum,0x7b9b55,0,.1,24,25,.16,13);k.shape(drum,stone,-5.5,.4,24.5,12,.6,7.6);k.m.shape(drum,0x3f7f80,-5.5,.62,24.5,10.6,.3,6.2,0,true);k.shape(drum,0x5d8a43,-5.5,.9,24.5,3,.5,2);
    box(0xc9bfa8,2.6,.24,24.4,2.2,.14,12.6);
    const palm=(u,v,h)=>{k.beam(0x6f5a45,[u,0,v],[u,h,v],.42);const n=detail?14:6;for(let i=0;i<n;i++){const a=i*2*pi/n,q=(r,y)=>[u+Math.cos(a)*r,h+y,v+Math.sin(a)*r];k.beam(0x4f7f3b,q(0,0),q(2,1),.22);k.beam(0x5c8c43,q(2,1),q(3.8,-.5),.2);}};
    palm(-1.4,20.6,6.2);k.tree(10.4,26,7);k.tree(-11.4,29,6);
    for(const [u,v] of [[-11,18.6],[6,19.4],[9.6,19.4],[5.4,28.6],[-9,29.4]])shrub(k,u,0,v,1.7);
  }

  return [
    {id:'linggarjati',group:crb,name:'Gedung Perundingan Linggarjati',alias:['Museum Linggarjati'],kind:'culture',h:11,pad:3,parts:['linggarB','linggarC','linggarD'],draw:linggar,view:{zoom:52,bearing:62,pitch:24}}
  ];
}
