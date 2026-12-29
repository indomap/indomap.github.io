import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, wall } from '../../../src/models/kawasan/bogor.js';

export function plans({ rect }){
  return {
    candiJawi:[645751.9,163748.8,.9395,44,44,26,[rect(22,22)]],
    gadingPrigen:[650748,169311,1.81,50,58,18,[[-19,6,19,6,19,-14,-3,-52,-31,-44,-29,-30]]]
  };
}

export function rows({ group, pi, sides, trim, brass, steel, drum, spire, taper, ball, crown, post }){
  function jawi(k){
    const {box,shape,frame,detail,beam}=k,brick=0x9a5a41,lawn=0x7c9a48,dark=0x625c52,mid=0x7b7365,pale=0x9c9482;
    // Brick curb, moat with lotus, a grass berm and the walled court.
    const edge=(c,r,w,y,h)=>{for(const s of sides){box(c,0,y,s*r,2*r+w,h,w);box(c,s*r,y,0,w,h,2*r-w);}};
    box(0x3c5a52,0,.2,0,43,.24,43);
    edge(brick,21.6,.7,.4,.8);
    box(lawn,0,.55,0,36.4,1.1,36.4);
    edge(0x7c4a37,18.3,.25,.45,.9);
    edge(brick,15.6,.7,1.15,2.3);
    edge(0xb27a5e,15.6,.9,2.35,.16);
    box(0xa9977b,3,1.14,1,16,.1,22);
    box(0xa9977b,-5.8,1.16,11,3,.1,9);
    box(0x8f8673,-5.8,.55,19.8,2.8,1.1,5);
    for(let i=0;i<4;i++)box(0xa06a50,-5.8,1.2+i*.32,16.9-i*.35,2.6,.34,1);
    box(0xa06a50,-5.8,1.75,15.6,2.6,1.3,1.1);
    if(detail)for(let i=0;i<70;i++){
      const t=(i*37%80)/80*39-19.5,v=19.3+i%3*.75,q=i%4,[x,z]=[[t,v],[t,-v],[v,t],[-v,t]][q];
      if(q||Math.abs(x+5.8)>2)shape(drum,i%3?0x6f9a55:0x9dbb6a,x,.36,z,.9,.08,.9);
    }
    // Fallen stones laid out in front of the temple.
    for(let i=0;i<16;i++)box(i%2?mid:pale,4+(i*5%9),1.35,9+(i>>2)*.9,1+i%3*.3,.5+i%2*.3,.8);
    const X=2.5,Z=-3,tier=(y,h,w,c,d=w)=>box(c,X,1.1+y+h/2,Z,w,h,d);
    for(const [y,h,w,c] of [[0,.8,11.6,dark],[.8,.7,10.8,mid],[1.5,.4,11.2,dark],[1.9,1.5,9.6,mid],[3.4,.4,10.4,pale],[3.8,.5,9.8,dark],[4.3,.9,7.9,mid],[5.2,.4,8.7,pale],[5.6,.6,7.6,dark],[6.2,.4,6,mid],[6.6,4.3,4.8,pale],[10.9,.35,5.4,mid],[11.25,.35,6,pale],[11.6,.5,6.6,mid]])tier(y,h,w,c);
    for(let i=0;i<11;i++){
      const w=5.9-i*.4,y=12.1+i*.8;
      tier(y,.5,w-.5,dark);tier(y+.48,.34,w,i%2?pale:mid);
      if(detail)for(const a of sides)for(const b of sides){box(pale,X+a*w*.42,1.1+y+1,Z+b*w*.42,.5,.55,.5);}
      if(detail&&i<9)for(let j=0;j<4;j++)frame(X,Z,j*pi/2)(pale,0,1.1+y+1,w/2-.12,.8,.6,.34);
    }
    tier(20.9,1.3,1.7,mid);tier(22.2,.3,2,pale);
    shape(ball,mid,X,24,Z,1.5,1.7,1.5);shape(spire,mid,X,25.2,Z,.6,1.4,.6);
    for(let i=0;i<4;i++){
      const b=frame(X,Z,i*pi/2),f=(c,u,y,v,w,h,d)=>b(c,u,y+1.1,v,w,h,d);
      // Doorway in front, niches elsewhere, each below a Kala head.
      f(mid,0,8.4,2.4,2.3,3.7,.7);f(0x24221f,0,8.1,2.72,1.1,2.8,.16);
      f(dark,0,10.5,2.75,2.1,.95,.6);f(pale,0,11.1,2.75,1.3,.5,.5);
      for(const s of sides){f(0xb0a791,s*2.05,8.7,2.45,.62,4,.24);if(detail)f(dark,s*1.42,8.6,2.45,.4,2.6,.2);}
      if(detail)for(let j=-3;j<=3;j++){f(j%2?pale:dark,j*1.25,2.7,4.84,.85,1,.16);f(j%2?dark:pale,j*1.02,4.75,3.99,.7,.55,.16);f(pale,j*1.5,1.1,5.42,.9,.4,.14);}
    }
    // The steep stair between two cheek walls.
    const st=(c,u,y,v,w,h,d)=>box(c,X+u,1.1+y,Z+v,w,h,d);
    for(let i=0;i<14;i++)st(i%2?mid:pale,0,(i+1)*.225,8.9-i*.42,1.9,(i+1)*.45,.44);
    for(const s of sides){
      for(let i=0;i<4;i++)st(i%2?dark:mid,s*1.6,.75+i*.75,8.3-i*1.15,1.2,1.5+i*1.5,1.6);
      st(pale,s*1.6,1.9,8.4,1.45,.8,1.1);shape(ball,mid,X+s*1.6,3.9,Z+8.2,1.3,1.7,1.4);
    }
    for(const [x,z] of [[-12,-12],[-13,3],[12,-13],[-8,-6],[13,8]])shape(ball,0x4f7d3d,x,1.7,z,1.7,1.5,1.7);
  }

  // Gate of two crossed tusks, with the painted board further up the drive.
  function tusks(k){
    const {box,shape,beam,frame,detail}=k,round3=ball,disc=detail?drum:post,bone=0xf3ead2,jade=0x1f7a4c;
    const n=detail?18:8,m=detail?12:6;
    for(const s of sides){
      const c=t=>[s*(11*(1-t)**3+34.5*t*(1-t)**2+18*t*t*(1-t)-4.4*t**3),27*t*(1-t)**2+45*t*t*(1-t)+17*t**3];
      const ringAt=i=>{const t=i/n,[x,y]=c(t),[a,b]=c(Math.max(0,t-.01)),[d,e]=c(Math.min(1,t+.01)),l=Math.hypot(d-a,e-b),r=1.35*(1-t)**.62+.05;
        return [...Array(m)].map((_,j)=>{const q=j*2*pi/m,o=r*Math.cos(q);return [x+(e-b)/l*o,y-(d-a)/l*o,s*.6*t*1.3+r*Math.sin(q)];});};
      for(let i=0;i<n;i++){
        const a=ringAt(i),b=ringAt(i+1),mid=v=>v.reduce((p,q)=>p.map((e,j)=>e+q[j]/m),[0,0,0]),g=mid(a);
        for(let j=0;j<m;j++){const h=(j+1)%m;facet(k,i>n-3?0xe5d5b0:bone,[a[j],a[h],b[h],b[j]],[(a[j][0]+a[h][0])/2-g[0],(a[j][1]+a[h][1])/2-g[1],(a[j][2]+a[h][2])/2-g[2]]);}
      }
      shape(disc,brass,s*11,.35,0,3.3,.7,3.3);
      // Tall painted boards on both sides.
      for(const u of [-2.2,2.2])box(steel,s*15.8+u,4,.2,.2,8,.2);
      box(s>0?0x2f7d50:0xd8d06a,s*15.8,6.2,.5,5,8.6,.3);
      box(s>0?0xe8a13a:0x6fae3e,s*15.8,4,.7,4.6,3.6,.12);
      shape(detail?ball:crown,s>0?0xe88f2c:0xd9b36a,s*15.8,4.6,.8,3,2.8,.5);
      if(detail)for(const e of sides){shape(ball,0x2b2622,s*15.8+e*.6,5,1.05,.4,.5,.2);shape(ball,s>0?0xe88f2c:0xd9b36a,s*15.8+e*1.2,5.9,.8,.9,.9,.4);}
      const f=wall(s*15.8,.6,0,5);
      if(detail)sign(k,f,s>0?'SAFARI PRIGEN':'5 MENIT LAGI',9,.5,s>0?'#ffffff':'#1f5a35',.12);
      if(detail)sign(k,f,'TAMAN SAFARI',7.7,.46,s>0?'#ffe07a':'#1f5a35',.12);
      if(detail)for(let i=0;i<9;i++)box(i%2?0x22262a:trim,s*(10.8+i*.02),.25,-2.4-i*1.1,.4,.5,1.1);
    }
    const f=frame(-17.1,-43.8,.376),w=wall(-17.1,-43.8,.376,21);
    for(const s of sides){f(jade,s*10.2,3.6,0,.9,7.2,.9);for(let i=0;i<4;i++)f(i%2?0xe6c77a:0x7b5a33,s*10.2,1+i*1.6,0,1,.7,1);}
    f(0x2f3a3f,0,8.3,0,21,4.8,.5);
    for(const s of sides){
      f(0x3aa0cf,-3.2*s,8.3,s*.32,13.8,4.3,.14);f(0x8cc152,7*s,8.3,s*.32,6.2,4.3,.14);f(jade,0,6.2,s*.36,20.6,.5,.14);
      const g=s>0?w:wall(-17.1,-43.8,.376+pi,21);
      sign(k,g,"Let's Go Safari!",8.5,1.7,'#ffffff',.5,-3.2);
      sign(k,g,'TAMAN SAFARI PRIGEN',11.6,1.25,'#1f7a4c',.1,1);
      for(let i=0;i<6;i++)f(i%2?0x1d2023:0xffffff,s*(4.7+i*.9),8.4,s*.42,.5,2.8,.1);
    }
    f(steel,0,11,0,20,.2,.2);
    facet(k,jade,[[-26.6,11,-40],[-24.6,11,-40.8],[-25.6,12.8,-40.4]],[.37,0,.93]);
    // Thatched guard hut and a giraffe on the median, cartoon animals beside the road.
    const hut=[-13.6,-35.6];
    shape(disc,0x6d5a45,hut[0],.8,hut[1],2.8,1.6,2.8);
    for(let i=0;i<8;i++){const a=i*pi/4;beam(0x4d3b2b,[hut[0]+1.5*Math.sin(a),0,hut[1]+1.5*Math.cos(a)],[hut[0]+1.5*Math.sin(a),3,hut[1]+1.5*Math.cos(a)],.12);}
    shape(taper,0x9b8c72,hut[0],3.7,hut[1],5.6,1.7,5.6);shape(taper,0xb3a37f,hut[0],4.9,hut[1],2.4,1,2.4);
    const animal=(x,z,c,h,neck,yaw)=>{
      const ball=detail?round3:crown;
      const g=frame(x,z,yaw),at=(u,y,v)=>[x+u*Math.cos(yaw)+v*Math.sin(yaw),y,z-u*Math.sin(yaw)+v*Math.cos(yaw)],q=(c,u,y,v,...r)=>{const [a,b,d]=at(u,y,v);shape(ball,c,a,b,d,...r,yaw);};
      g(0x9a5a41,0,.4,0,2.4,.8,2.4);
      q(c,0,1+h*.42,0,h*.62,h*.72,h*.56);q(trim,0,1+h*.38,h*.12,h*.42,h*.52,h*.4);
      for(const s of sides){q(c,s*h*.17,1,h*.05,h*.24,h*.34,h*.3);if(detail)q(c,s*h*.34,1+h*.5,h*.1,h*.16,h*.42,h*.18);q(c,s*h*.17,1+h*(.98+neck),0,h*.17,h*.22,h*.1);if(detail)q(0x1e1c1a,s*h*.09,1+h*(.84+neck),h*.2,h*.07,h*.09,h*.05);}
      if(neck)beam(c,at(0,1+h*.6,0),at(0,1+h*(.8+neck),h*.05),h*.11);
      q(c,0,1+h*(.8+neck),h*.03,h*.4,h*.38,h*.38);q(trim,0,1+h*(.73+neck),h*.18,h*.24,h*.2,h*.2);
      if(neck&&detail)for(let i=0;i<14;i++)q(0x8a5427,Math.sin(i*2.4)*h*.27*(i<8?1:.42),1+h*(i<8?.3+i*.05:.62+(i-8)*.06),Math.cos(i*2.4)*h*.25*(i<8?1:.42),h*.1,h*.1,h*.1);
    };
    animal(-10.9,-31,0xe5b64c,2.6,.75,.1);
    animal(16,-7,0x7f94a8,2.6,0,-.5);animal(17,-11.5,0xb9773b,2.3,0,-.5);
    animal(-17,-9,0x8b6a48,2.5,0,.5);animal(-19.5,-14,0xd79a3c,2.3,0,.5);
    if(detail)for(let i=0;i<7;i++)shape(ball,[0xd2453a,0x5c8a43,0xe6b43a][i%3],14.3+i*.8,.7,-3-i%2,1.2,1.2,1.2);
  }

  return [[
    {group,id:'candiJawi',name:'Candi Jawi',alias:['Candi Jajawa'],kind:'culture',h:27,pad:1,draw:jawi,view:{zoom:54,bearing:78,pitch:24,scaled:false}}
  ], [
    {group,id:'gadingPrigen',name:'Gerbang Gading Taman Safari Prigen',alias:['Gerbang Gading Prigen'],kind:'park',h:18.5,pad:3,draw:tusks,view:{zoom:50,bearing:92,pitch:13,scaled:false}}
  ]];
}
