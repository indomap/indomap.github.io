import * as THREE from 'three';
import { at, sign } from '../../../src/models/bsd-landmarks.js';
import { facet, pitched, round, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    alunBojonegoro:[558354,107034,-.0286,193,222,20,[[-95,-108,96,-108,95.5,109.5,26,108.5,-93.5,107.5]]],
    masjidDarussalam:[558197.56,107034.22,1.4127,31,58,24,[[-15,-26,15,-26,15,32,-15,32]]]
  };
}

export function rows({ group, pi, white, cyl, ball, bush, above, moved, diamonds, limb }){
  // Alun-alun Bojonegoro: a grove of old trees around the fountain, the parade
  // ground with its stage, and the mosque across the street.
  function bojonegoro(k,p){
    const {box,shape,detail,tree}=k,lawn=(c,y,...q)=>facet(k,c,q.map(([u,v])=>[u,y,v])),pave=0xc7b9a6;
    facet(k,0x6f9a4b,p.path.map(v=>[v.x,.25,v.y]));
    lawn(0x7fae52,.42,[-76,28],[88,28],[88,92],[-76,92]);
    for(const [x,z,w,d] of [[0,-106.6,184,2.4],[0,106,186,2.2],[-93,0,2.2,208],[94,0,2.2,208],[-5,16,178,4]])box(pave,x,.32,z,w,.3,d);
    // Paved court with three planters, the octagonal pool and its pergola.
    lawn(pave,.5,[-21,-84],[-12,-88],[0,-85],[13,-54],[8,-46],[-6,-43],[-16,-52],[-23,-66]);
    const eight=new THREE.CylinderGeometry(.5,.5,1,8).rotateY(pi/8),six=new THREE.CylinderGeometry(.5,.5,1,6);
    shape(eight,0x7b8f7a,1,1,-62,16,1.2,16);shape(eight,0x4a8fa6,1,1.35,-62,14.4,.7,14.4);
    shape(eight,0xb0584a,1,1.6,-62,4,1.6,4);
    for(let i=0;i<8;i++){const a=i*pi/4;limb(k,0xdaf0f4,[[1+Math.sin(a)*1.4,2.2,-62+Math.cos(a)*1.4],[1+Math.sin(a)*2.4,6.4,-62+Math.cos(a)*2.4],[1+Math.sin(a)*5,1.8,-62+Math.cos(a)*5]],.16,.08);}
    for(const [x,z] of [[-9.6,-72],[-9.6,-52],[10.4,-52]]){shape(six,0x6d8f63,x,1,z,9.6,1.1,9.6);shape(ball,0x86b13c,x,1.5,z,8,3.6,8);}
    for(let i=0;i<7;i++){const a=2.1+i*.36,x=1+Math.sin(a)*12.5,z=-62+Math.cos(a)*12.5;box(0xefe2cf,x,2.4,z,.7,4.8,.7);const f=k.frame(x,z,a);f(0xc8323a,0,5,0,4.8,.5,.5);if(detail)for(let j=-2;j<3;j++)f(0xc8323a,j,5.4,0,.2,.25,2.4);}
    for(const [x,z] of [[-61,-38.3],[-43,-31]]){shape(cyl,0x567f3c,x,.9,z,10,.9,10);shape(cyl,0x9dc254,x,1.1,z,8,.9,8);shape(cyl,0x567f3c,x,1.4,z,4,.9,4);}
    // Stage, flag and the red-roofed stand on the parade ground.
    box(0xd9d2c2,-17,.6,87,20,.7,18);box(0xd9d2c2,-17.6,.5,67,3.6,.4,24);box(0xcbb9a0,-18,.8,97,50,1.2,4);
    box(0xefe6d3,-18,2.4,103,52,4,6);pitched(k,-18,103,55,10,4.4,2.6,0x9a3b2c);
    for(let i=0;i<11;i+=detail?1:5)box(0xf3ede0,-18+(i-5)*5,2.2,98.8,.45,4.4,.45);
    box(0xdcdedd,-17.6,7,76,.2,14,.2);box(0xd3262b,-16.3,13.2,76,2.5,.8,.08);box(white,-16.3,12.4,76,2.5,.8,.08);
    const grown=(x,z,h)=>{box(0x5f4a38,x,h*.3,z,.9,h*.6,.9);shape(bush,Math.sin(x+z)>0?0x3c7038:0x4f8a41,x,h*.72,z,h*1.15,h*.62,h*1.1);};
    // The grove: four blocks and a belt around the field.
    const step=detail?11:26;
    for(let x=-88;x<=90;x+=step)for(let z=-101;z<=102;z+=step){
      const n=Math.sin(x*3.1+z*1.7)*43.7,j=n-Math.floor(n),u=x+(j-.5)*5,v=z+(.5-j)*5;
      const open=Math.hypot(u+2,(v+65)*.9)<26||Math.hypot(u+54,v+40)<17||v>22&&v<112&&u>-80&&u<89||Math.abs(v-16)<4||u<-88||u>89;
      if(!open)grown(u,v,(detail?12:20)+j*4);
    }
    for(let v=30;v<104;v+=detail?9:24)for(const u of [-85,-79,92])tree(u,v,10+v%4);
    // Masjid Agung Darussalam faces the square: tall portal, three arches, green dome.
    const q=p.parts.masjidDarussalam,c=[0,1].map(i=>q.reduce((s,v)=>s+(i?v.y:v.x),0)/q.length);
    const m=moved(k,...at({x:c[0],z:c[1],yaw:0},-3,0),1.4413),sand=0xd9bd98,buff=0xeadbc4;
    m.box(buff,0,5,-3,29,10,50);m.box(0xe8e4da,0,10.2,-3,29.6,.5,50.6);
    pitched(m,0,-21,15,19,10.3,1.6,0xc3cfca,pi/2);
    for(const s of [-1,1])row(m,wall(s*14.5,-3,s*pi/2,48),9,1,2.4,6,{geo:round,color:0x4a5f5c,trim:sand});
    m.box(sand,0,6.6,24.5,29.4,13.2,5);m.box(buff,0,12.9,24.7,30.4,.9,5.8);
    for(const s of [-1,1]){m.box(buff,s*13.2,6.4,26.8,3.2,12.8,1.4);m.box(0xa9b894,s*4.6,5,27.1,.8,9.4,.4);}
    row(m,wall(0,27,0,24),1,.5,5.6,7.4,{geo:round,color:0x2b2420,trim:0xc79a6c,out:.1});
    for(const s of [-1,1])row(m,wall(s*7.8,27,0,8),1,.5,4,6.4,{geo:round,color:0x2b2420,trim:0xc79a6c,out:.1});
    m.box(0xc79a6c,0,9.2,27.3,20.4,.6,.8);sign(m,m.face(0,27,0,24),'Masjid Agung Darussalam',11,1.2,'#ffffff',.2);
    m.shape(cyl,buff,0,11.4,12,14.6,2.4,14.6);diamonds(m,0,12.4,12,7,9.4,(i,j,t)=>(i+j+t)%2?white:0x3e8f5c,.04);
    for(const s of [-1,1])for(const z of [2,22]){m.shape(cyl,buff,s*12,12,z,2.6,3.6,2.6);diamonds(m,s*12,13.8,z,1.7,2.4,(i,j,t)=>t?white:0x3e8f5c,.04);}
  }

  return [
    {group,id:'alunBojonegoro',name:'Alun-Alun Bojonegoro',alias:['Alun-Alun Kabupaten Bojonegoro','Masjid Agung Darussalam Bojonegoro'],kind:'park',h:27,parts:['masjidDarussalam'],pad:8,draw:above(bojonegoro,.5),view:{zoom:190,bearing:62,pitch:34}}
  ];
}
