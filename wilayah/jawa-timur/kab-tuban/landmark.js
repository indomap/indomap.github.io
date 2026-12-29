import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, round, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    masjidTuban:[578689.6,78903.7,1.266,54,60,46,[[-26,-22,-9,-22,-9,-28,9,-28,9,-22,26,-22,26,6,21,6,21,31,-21,31,-21,6,-26,6]]],
    kwanSingBio:[577205.17,77889.29,2.4677,102,89.5,17,[[-51,-44.7,51,-44.7,51,-20.5,50,10.2,35.2,10.2,35,12,26.4,12,26.4,43.8,-51,44.7]]]
  };
}

export function rows({ group, pi, white, gold, cyl, tip, ball, jade, maroon, moss, thin, moved, diamonds, limb, crab }){
  // Masjid Agung Tuban: a square hall between two long wings, under three blue
  // domes with yellow lattice and six minarets.
  function tuban(k){
    const {box,shape,detail}=k,sky=0x6fb2dd,royal=0x2263b4,navy=0x1c4377,lime=0xc6cf78,sun=0xe9cf4e,pink=0xe0a394;
    const weave=(i,j,t)=>j<1?royal:j<5&&t===j%2?sun:0x234c86;
    const dome=(x,y,z,r)=>{shape(cyl,sky,x,y+r*.25,z,r*1.95,r*.5,r*1.95);diamonds(k,x,y+r*.5,z,r,r*1.45,weave);};
    const minaret=(x,z,h,r)=>{
      shape(cyl,pink,x,h*.27,z,r*2,h*.54,r*2);
      if(detail)for(let i=1;i<5;i++)shape(cyl,i%2?royal:lime,x,h*(.12*i),z,r*2.12,h*.014,r*2.12);
      for(const [y,w,a,c] of [[.53,2.5,.02,lime],[.56,2.9,.035,sky],[.61,1.7,.08,sun],[.66,2.3,.022,lime],[.69,1.5,.05,royal],[.725,2,.02,sun]])shape(cyl,c,x,h*y,z,r*w,h*a,r*w);
      shape(tip,royal,x,h*.86,z,r*1.7,h*.26,r*1.7);
    };
    const frame=(x,z,yaw,w,h,door)=>{
      const f=k.frame(x,z,yaw);
      f(lime,0,h/2,0,w,h,.3);f(royal,0,h-.5,.1,w,1,.5);
      for(const s of [-1,1])f(royal,s*(w/2-.4),h/2,.1,.8,h,.5);
      row(k,wall(x,z,yaw,w),1,.7,door,h*.62,{geo:round,color:0x173a63,trim:sky,out:.3});
    };
    box(0xd9d5cb,0,.35,2,46,.7,56);
    box(sky,0,6,-10,50,12,22);box(royal,0,12.2,-10,50.6,.6,22.6);box(0xdfe8ec,0,12.6,-10,48,.4,20);
    box(sky,0,5,-24.5,16,10,6);
    box(sky,0,14,-9,20,5,19);box(royal,0,16.7,-9,20.8,.5,19.8);
    dome(0,17,-9,7.2);
    for(const s of [-1,1]){
      dome(s*17,12.6,-10,4.5);
      for(const z of [-19,1])minaret(s*11,z,z>0?33:30,1.45);
      minaret(s*22.6,3,44,1.95);
      // Wing with an arcade towards the court and a tiled gatehouse in front.
      box(sky,s*14.4,5,12,11,10,24);box(royal,s*14.4,10.2,12,11.6,.5,24.6);
      row(k,wall(s*8.9,10,-s*pi/2,18),5,1.2,2.3,5.4,{geo:round,color:0x1b3550,trim:white});
      row(k,wall(s*19.9,12,s*pi/2,20),5,1.2,2.4,6.4,{geo:round,color:0x4f8fc4,trim:lime});
      box(sky,s*14.4,6.2,21.4,12,12.4,10);box(white,s*14.4,12.6,21.4,12.8,.4,10.8);
      frame(s*14.4,26.6,0,11.6,12,3.6);frame(s*8.2,21.4,-s*pi/2,9.4,12,2.6);frame(s*20.6,21.4,s*pi/2,9.4,12,2.6);
      shape(cyl,sky,s*14.4,13.3,21.4,6,1.2,6);diamonds(k,s*14.4,13.8,21.4,3.5,4.6,()=>navy,.3);
      if(detail)for(const a of [-1,1])for(const b of [-1,1])shape(ball,gold,s*14.4+a*5.8,13.3,21.4+b*4.8,1.1,1.1,1.1);
    }
    // Entrance arcade with a stepped crest.
    box(sky,0,4.6,2.4,17.6,8.4,3.4);
    row(k,wall(0,4.1,0,17),5,.9,2.3,5,{geo:round,color:0x1b3550,trim:white,step:3.4});
    box(0xd58b4c,0,7.8,4.2,17.6,1,.4);box(royal,0,9,2.4,18,.5,4);
    for(let i=0;i<4;i++)box(i%2?0xcfe0ea:sky,0,9.9+i*1.1,3.6,9-i*2.4,1.1,.8);
    for(let i=0;i<4;i++)box(0xd8d6ce,0,.15+i*.28,29.5-i*.9,30,.3,2);
    sign(k,wall(0,27.2,0,30),'Masjid Agung Tuban',2.5,1.9,'#ffffff',.2);
    box(0xc4c0b4,0,1.1,26.4,25,.6,.6);
  }

  // Roof with gilded ridges and corners that sweep up.
  function eaves(k,x,z,w,d,y,rise,c,over=1){
    hipped(k,x,z,w,d,y,rise,c,{over});
    const a=w/2+over,b=d/2+over,r=Math.min(a,b);
    if(k.detail)for(const s of [-1,1])for(const t of [-1,1])limb(k,0xd9a83e,[[x+s*(a-r),y+rise+.1,z+t*(b-r)],[x+s*a,y+.1,z+t*b],[x+s*(a+.7),y+1,z+t*(b+.7)]],.16);
    if(a!==b)k.beam(0xd9a83e,[x-(a-r),y+rise+.15,z-(b-r)],[x+(a-r),y+rise+.15,z+(b-r)],.2);
  }

  // Klenteng Kwan Sing Bio: the crab gate faces the sea, courts and green halls lie behind.
  function kwan(k){
    const {box,shape,detail}=k,scarlet=0xc92f2b,orange=0xc2582c,lacquer=0xd9a83e;
    box(0xb0554a,-12.3,.2,16,77.4,.4,55);box(0xb0554a,37,.2,-5.3,28,.4,30);box(0x9d9c94,0,.18,-33,102,.36,23.5);
    // Long green hall at the back, three galleries and a raised centre.
    box(0xe9dfc8,1,6.4,-32.6,94,12.8,17);
    for(const s of [-1,1])row(k,wall(1,-32.6+s*8.5,s>0?0:pi,90),detail?26:6,1,2.2,2.2,{color:0x51382c,trim:scarlet});
    for(let i=1;i<3;i++){
      const y=i*4.2;box(moss,1,y,-32.6,99,.4,21.5);box(lacquer,1,y+.28,-32.6,99.4,.18,21.9);
      for(const s of [-1,1])row(k,wall(1,-32.6+s*8.5,s>0?0:pi,90),detail?26:6,y+1,2.2,2.2,{color:0x51382c,trim:scarlet});
    }
    eaves(k,1,-32.6,98,21,12.8,4.4,moss);
    box(0xefe6d2,1,16.6,-32.6,16,5.6,9);box(scarlet,1,19,-32.6,16.4,.4,9.4);eaves(k,1,-32.6,16,9,19.4,2.6,moss,1.6);
    // Purple halls to the sides and the grey one beside the court.
    for(const [x,z,w,d,h] of [[-35.5,21.5,30,30,7],[37,-9.5,25,21,7]]){
      box(0xe8d9bd,x,h/2,z,w,h,d);eaves(k,x,z,w,d,h,6,maroon);
      for(const [f,l] of [[wall(x,z+d/2,0,w),w],[wall(x,z-d/2,pi,w),w]])row(k,f,Math.round(l/5),.6,2.6,4.4,{color:0x5a2d25,trim:scarlet});
    }
    box(0xdccfb2,-35.5,2.6,40.4,30,5.2,7);box(maroon,-35.5,5.4,40.4,30.6,.4,7.8);
    box(0xd6d4cc,-35.3,3,-7,29,6,25);pitched(k,-35.3,-7,30,26,6,2.4,0xb8bbb9);
    box(0xe8d9bd,42.5,2.2,5.6,14,4.4,8);pitched(k,42.5,5.6,15,9,4.4,1.6,maroon);
    // Two corridors around the first court.
    for(const [x,z,len,w] of [[-16.2,8.5,56,7],[20.5,11.5,64,8]]){
      pitched(k,x,z,len,w,4.2,1.5,0xcf6250,pi/2);
      for(let i=0,n=detail?12:3;i<=n;i++)for(const s of [-1,1])box(scarlet,x+s*(w/2-.6),2.1,z+(i/n-.5)*(len-2),.4,4.2,.4);
    }
    for(const [x,z,w,d,y] of [[.8,31,9,8,4.4],[1.2,17,10,14,3.8],[2.4,-10,9,9,4]]){
      for(const s of [-1,1])for(const t of [-1,1])shape(cyl,scarlet,x+s*(w/2-.6),y/2,z+t*(d/2-.6),.6,y,.6);
      if(d>9||z<0)box(0xefe3c8,x,1.7,z,w-3,3.4,d-3);
      box(lacquer,x,y-.2,z,w,.5,d);eaves(k,x,z,w,d,y,2.6,z>30?0xd9793f:0xb5503f);
    }
    for(const x of [-8,11])for(const z of [2,8,20,28,34])if(detail||z===20)k.tree(x,z,5+z%3);
    // Crab gate.
    const g=moved(k,-.6,40.2),pillar=(u,h,w)=>{g.box(orange,u,h/2,0,w,h,w);g.box(0x8c3a20,u,.4,0,w+.2,.8,w+.2);};
    for(const s of [-1,1]){
      pillar(s*3.2,6.4,1);pillar(s*7,4.6,.9);
      g.box(scarlet,s*5.1,3.8,0,3.2,.8,.5);
      for(let i=0;i<(detail?9:3);i++)g.box(0xb9b4a8,s*(3.9+i*(detail?.3:1.1)),1.7,0,.08,3,.08);
      hipped(g,s*7,0,7.4,2.6,4.7,1.1,0x9c4440,{over:.4,eave:scarlet});hipped(g,s*6.2,0,5,1.8,5.9,.9,0x9c4440,{over:.3,eave:scarlet});
      limb(g,scarlet,[[s*10.8,5,1.4],[s*11.8,6,1.7]],.2);limb(g,scarlet,[[s*5.8,7,.9],[s*7,7.3,1.1],[s*7.6,8.2,1.1]],.34,.22);
      // Murals of a black and a white horse.
      g.box(0x57b3ad,s*11.4,1.9,0,6.4,3.8,.5);g.box(0x9c4440,s*11.4,4.1,0,7,.5,1.6);
      const h=s<0?0x22262a:0xf6f4ee;
      g.shape(ball,h,s*11.4,1.8,.3,2.2,1,.3);limb(g,h,[[s*10.6,2,.35],[s*10,3,.35],[s*9.5,2.8,.35]],.24,.12);
      for(const u of [-.8,-.5,.5,.8])g.beam(h,[s*11.4+u,1.6,.35],[s*11.4+u*1.5,.6,.35],.1);
    }
    g.box(0x2c7a63,0,5.2,0,5.6,2.4,.5);
    facet(g,0xe2574c,[[-2.1,4.2,.3],[2.1,4.2,.3],[1.5,5.6,.3],[0,6.5,.3],[-1.5,5.6,.3]],[0,0,1]);
    g.box(scarlet,0,3.7,.1,5.6,.9,.6);sign(g,g.face(0,.4,0,6),'KWAN SING BIO',3.7,.5,'#f0c34b',.06);
    g.box(scarlet,0,6.9,0,9.4,1.2,1.6);g.box(white,0,6.9,.82,8.6,.8,.1);
    for(let i=-1;i<2;i++)g.shape(ball,0x26323a,i*1.3,6.9,.9,.7,.7,.2);
    g.box(0x8d8b86,0,8,0,6.6,1.1,1.6);for(const s of [-1,1])g.box(scarlet,s*4,8,0,1,1.4,2);
    eaves(g,0,0,9.6,3,8.6,1.4,maroon,.8);
    crab(g,{c:jade,belly:0xb9ae84,claw:0x69a595,dark:0x25463f,y:10.7,z:.2,s:.78,palm:[1.5,1.9,1.3],
      claws:[[3,.2,1],[4.9,.7,1.2],[5.2,1.9,1]],
      curl:[[[[-.2,1,0],[-.9,1.9,0],[-2,2.3,0],[-3,2,0]],1],[[[-.6,.4,0],[-1.7,.8,0],[-2.7,1.3,0]],0]],
      legs:[[[2.6,0,.4],[4.6,.4,.6],[6.2,-1.4,1]],[[2.6,0,-.2],[4.8,.6,-.2],[6.8,-1.6,.1]],[[2.4,0,-.8],[4.6,.7,-1],[6.4,-1.5,-1]]]});
    for(const s of [-1,1]){shape(cyl,scarlet,-.6+s*11,5,42.6,.2,10,.2);shape(ball,lacquer,-.6+s*11,10,42.6,.5,.5,.5);}
  }

  return [
    {group,id:'masjidTuban',name:'Masjid Agung Tuban',kind:'culture',h:46,pad:6,draw:thin(tuban),view:{zoom:92,bearing:92,pitch:17}},
    {group,id:'kwanSingBio',name:'Klenteng Kwan Sing Bio',alias:['Kelenteng Kwan Sing Bio Tuban','Klenteng Tuban'],kind:'culture',h:23,pad:5,draw:thin(kwan),view:{zoom:92,bearing:154,pitch:24}}
  ];
}
