import { facet, hipped, raised, round, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    alunPasuruan:[671953.7,161472.8,-.4395,111,130,30,[[-52,-69,52,-69,52,-28,50,4,49,60,45,62,-54,62,-57,58,-56.5,-64]]],
    anwarPas:[671953.7,161472.8,-.4395,62,64,34,[[-144.9,-39.2,-120.1,-43.1,-83.1,-47.3,-83.1,-34.8,-105,-32.8,-104.2,2.3,-83.9,2.2,-84.2,13.5,-128.3,16.1,-142.3,17]]],
    payungPas:[671953.7,161472.8,-.4395,26,72,12,[[-57.6,-55.4,-59,16.4,-83.4,16.1,-83.9,2.2,-82.8,-55.8]]]
  };
}

export function rows({ group, pi, sides, brass, drum, spire, ball, crown, cap, dish, post }){
  // Arched gate of the Pasuruan square, cream with teal fretwork.
  function squareGate(k,x,z,yaw){
    const f=k.frame(x,z,yaw),cream=0xe8cf9a,teal=0x2f5a63;
    for(const s of sides){
      f(cream,s*3.9,4.2,0,1.9,8.4,1.9);
      if(k.detail){f(teal,s*3.9,1,0,2.1,2,2.1);f(0xcfd6cf,s*3.9,5.2,.98,1.1,5,.1);f(0xcfd6cf,s*3.9,5.2,-.98,1.1,5,.1);f(cream,s*9.8,2.4,0,1,4.8,1.1);}
      f(teal,s*3.9,8.6,0,2.4,.45,2.4);f(cream,s*3.9,9.3,0,1.2,1.1,1.2);
      const c=[x+s*3.9*Math.cos(yaw),z-s*3.9*Math.sin(yaw)];
      k.shape(spire,brass,c[0],10.7,c[1],1,1.8,1);
      f(0x25343a,s*7.4,.7,0,5,1.4,.9);f(0xcfd6cf,s*7.4,2.7,0,5,2.6,.6);f(cream,s*7.4,4.2,0,5.3,.45,1);
    }
    for(let j=k.detail?0:9;j<8;j++){const u=(j-3.5)*.74,h=4.4+2.7*Math.sqrt(1-(u/2.98)**2);f(j%2?teal:cream,u,(h+8.1)/2,0,.75,8.1-h,1.5);}
    f(cream,0,8.3,0,6,.5,1.8);
  }

  function pasuruan(k){
    const {box,shape,beam,frame,detail}=k,pave=0xe3d9c8,cocoa=0x8d6b5b,white=0xf7f7f2,mint=0x0f7a5c,pole=detail?drum:post,dome=detail?cap:dish;
    const lawn=[[-51,-67],[50,-67],[50,-28],[48.5,4],[47.5,58],[44,60.5],[-53,60.5],[-55.5,57],[-55,-62]];
    facet(k,cocoa,lawn.map(([x,z])=>[x*1.02,.22,z*1.02]));
    lawn.forEach(([x,z],i)=>{const [u,v]=lawn[(i+1)%lawn.length].map(e=>e*1.02),a=x*1.02,b=z*1.02;facet(k,cocoa,[[a,-.5,b],[u,-.5,v],[u,.22,v],[a,.22,b]],[a+u,0,b+v]);});
    facet(k,0x74994a,lawn.map(([x,z])=>[x*.985,.36,z*.985]));
    // Eight straight paths and the compass rose, as mapped.
    for(const [x,z] of [[49.2,-.2],[-1.7,60],[1.2,-65],[-54,-3.2],[-45.6,-50.3],[-46.3,40.5],[42.2,46.1],[43.8,-55.1]]){
      const l=Math.hypot(x,z),f=frame(x/2,z/2,Math.atan2(x,z));
      f(pave,0,.42,5,6.4,.2,l-12);f(cocoa,0,.5,5,.5,.08,l-12);
      if(detail)for(const s of sides){f(0xb79a86,s*2.7,.5,5,.4,.08,l-12);
        {const g=frame(x*.62,z*.62,Math.atan2(x,z));g(0x23282b,s*4.2,2.5,0,.16,5,.16);g(0x23282b,s*4.2,4.7,0,1.3,.1,.1);for(const t of sides)g(0xf6e2ac,s*4.2+t*.65,4.45,0,.42,.42,.42);}}
    }
    shape(pole,cocoa,0,.45,0,31,.4,31);shape(pole,pave,0,.55,0,29.4,.4,29.4);
    for(let i=0;i<16;i++){
      const a=i*pi/8,q=(r,b)=>[r*Math.sin(b),.8,r*Math.cos(b)];
      facet(k,i%2?0xb98d76:0x9a948a,[q(6,a),q(10.5,a-.17),q(14,a),q(10.5,a+.17)]);
    }
    // The monument: a ribbed shaft over a red seat.
    shape(pole,0x32363a,0,.95,0,11,.5,11);shape(pole,0x9b2f2c,0,1.5,0,9,.8,9);shape(pole,white,0,2.1,0,7.6,.5,7.6);
    for(let i=0;i<8;i++){const f=frame(0,0,i*pi/4);f(0x9b2f2c,0,1.6,4.9,1.2,1.6,1.3);f(white,0,2.5,4.9,1.3,.25,1.5);if(i%2===0)f(white,0,4.6,2.6,1.1,4.6,.8);}
    for(let i=0;i<4;i++){
      const f=frame(0,0,i*pi/2);
      f(white,0,9.6,.95,1.15,14.6,.55);f(0xc8b9a0,.42,9.4,1.26,.12,13.6,.12);f(0xc8b9a0,-.42,9.4,1.26,.12,13.6,.12);
      f(0x3a3f43,0,17.2,1.1,.8,1.1,.5);f(white,0,6.6,1.9,.5,1,.6);
    }
    box(0xd9ccb4,0,9.7,0,1.5,15.2,1.5);box(brass,0,17.9,0,1.3,1,1.3);
    for(const [x,z,a] of [[-53.5,-3.2,pi/2],[48.6,-.2,pi/2],[1.2,-65,0],[-1.7,59.5,0]])squareGate(k,x,z,a);
    for(const [x,z,r] of [[-34,-46,8],[-40,-22,8],[-44,18,9],[-34,43,8],[27,-46,6],[36,-22,5],[34,24,8],[14,40,5],[-14,-46,5],[-14,46,5],[40,-40,5],[-24,-60,4]]){
      beam(0x6b4c38,[x,0,z],[x,r*.8,z],.4);shape(crown,r%2?0x3c7241:0x2f6236,x,r*1.05,z,2*r*.8,r*1.1,2*r*.8,x);}
    for(let i=0;i<(detail?26:12);i++){const t=i/(detail?26:12);for(const [x,z] of [[-49+95*t,-64],[46.5,-60+115*t]])if(Math.abs(x-1)>13&&Math.abs(z)>13)shape(detail?ball:crown,0x5b8a3d,x,1.1,z,3.4,1.8,1.6);}
    // Twelve folding umbrellas in front of the mosque.
    box(0xd6d1c5,-70.6,0,-19.6,24.8,.9,71);
    const oct=(r,y,q=0)=>i=>{const a=(i+q)*pi/4,e=r/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));return [e*Math.sin(a),y,e*Math.cos(a)];};
    for(let i=0;i<6;i++)for(const c of [-76.8,-64.4]){
      const z=-50+i*12.2,at=p=>[c+p[0],p[1],z+p[2]],put=(color,...p)=>facet(k,color,p.map(at));
      shape(pole,0xe7d6a4,c,3.6,z,.95,6.6,.95);if(detail)shape(pole,mint,c,.8,z,1.5,.7,1.5);shape(pole,mint,c,6.4,z,1.7,1,1.7);
      const a=oct(.6,6.9),b=oct(2.5,8.3),g=oct(3.9,8.75,.5),h=oct(5.95,9.3);
      for(let j=0;j<8;j++){
        put(mint,a(j),a(j+1),b(j+1),b(j));if(!detail){put(0xeee8d8,b(j),b(j+1),h(j+1),h(j));continue;}
        put(0x8f8d84,b(j),b(j+1),g(j));put(0xeee8d8,b(j),g(j),h(j));put(0xeee8d8,b(j+1),h(j+1),g(j));put(0xf5f0e2,h(j),g(j),h(j+1));
        if(detail)beam(mint,at(b(j)),at(g(j)),.11),beam(mint,at(b(j+1)),at(g(j)),.11);
      }
    }
    // Al-Anwar: arcades on two floors between taller wings, dome and minaret.
    const hall=(x,z,w,d,h)=>{box(white,x,h/2-.4,z,w,h+.8,d);box(0xd7dbd9,x,h+.1,z,w+.8,.4,d+.8);box(0xa9b0b1,x,h+.35,z,w-1,.2,d-1);};
    hall(-124.5,-12,38,52,10.4);
    hipped(k,-126,-12,32,48,10.6,2.4,0x8f979b,{over:0,cut:.6,eave:white});
    hall(-94.5,-40,21,10.5,13);hall(-94.5,8.2,20.4,11,13);
    const arches=(f,n,y,h,c=0x3a4a50)=>row(k,f,n,y,f.len/n*.62,h,detail?{geo:round,color:c,trim:white,out:.06}:{color:c,out:.06});
    const front=wall(-105.4,-15.6,pi/2,37);
    arches(front,9,.5,3.7);arches(front,9,5.9,3.2);
    if(detail)for(let i=-4;i<=5;i++)frame(-105.2,-15.6,pi/2)(white,(i-.5)*4.11,5.4,.35,.6,10.8,.6);
    for(const y of [5,10.4]){frame(-105.2,-15.6,pi/2)(white,0,y,.4,37,.5,1);frame(-105.2,-15.6,pi/2)(0x2ba0a8,0,y+.42,.8,37,.12,.12);}
    for(const s of sides)frame(-104.9,-15.6,pi/2)(0x3aa9b4,s*2.05,5.4,.5,.5,10.6,.3);
    frame(-105,-15.6,pi/2)(0x3aa9b4,0,11.3,.3,5,1.2,.3);
    for(const [z,w,d] of [[-40,21,10.5],[8.2,20.4,11]]){
      const s=z<0?1:-1;
      for(const y of [.5,4.7,8.9]){
        arches(wall(-84,z,pi/2,d-1),3,y,2.9,y>4?0x8a4c34:0x3a4a50);
        arches(wall(-94.5,z+s*d/2,s>0?0:pi,w-2),6,y,2.9,y>4?0x8a4c34:0x3a4a50);
        if(detail)arches(wall(-94.5,z-s*d/2,s>0?pi:0,w-2),6,y,2.9);
        box(0xdfe5e4,-94.5,y+3.7,z,w+1.2,.3,d+1.2);
      }
    }
    if(detail)for(let i=0;i<11;i++)for(const x of [-105.5,-143])box(white,x,11.3,-37.5+i*5.1,.7,1.3,.7);
    shape(pole,white,-121.8,12.8,-12.6,13.4,2.6,13.4);
    if(detail)for(let i=0;i<12;i++){const a=i*pi/6;frame(-121.8,-12.6,a)(0x4b7f8a,0,12.9,6.7,1.4,1.5,.2);}
    shape(dome,white,-121.8,14,-12.6,13,13.4,13);shape(spire,brass,-121.8,21.6,-12.6,.7,2.6,.7);
    const mx=-109,mz=10.5;
    shape(pole,white,mx,14,mz,3.6,28,3.6);
    for(const [y,r] of [[12,4.4],[18.4,5.4],[24.6,5.2]]){shape(pole,mint,mx,y,mz,r,.7,r);shape(pole,white,mx,y+.8,mz,r-.3,.9,r-.3);}
    if(detail)for(let i=0;i<8;i++){const a=i*pi/4;for(const y of [15.6,21.9,27])frame(mx,mz,a)(0x3f5a55,0,y,1.72,.7,1.7,.14);}
    shape(pole,mint,mx,28.4,mz,4.6,.6,4.6);shape(dome,mint,mx,28.6,mz,3.4,3.8,3.4);shape(spire,brass,mx,31.3,mz,.5,2.2,.5);
  }

  return [
    {group,id:'alunPasuruan',name:'Alun-Alun Kota Pasuruan',alias:["Masjid Agung Al-Anwar Pasuruan","Masjid Jami' Al-Anwar",'Payung Madinah Pasuruan'],kind:'culture',h:34,parts:['anwarPas','payungPas'],pad:3,draw:k=>pasuruan(raised(k,.55)),view:{zoom:150,bearing:62,pitch:30,scaled:false}}
  ];
}
