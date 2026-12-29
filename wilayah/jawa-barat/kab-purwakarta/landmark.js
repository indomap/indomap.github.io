import { sign } from '../../../src/models/bsd-landmarks.js';
import { embankment, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    jatiluhur:[61330,37830,2.8677,1244,474,93,[[600,-14,583,48,445,118,352,171,236,237,97,232,62,186,4,186,-36,229,-61,229,-143,140,-285,100,-551,29,-622,16,-622,-16,-403,-62,-60,-78,0,-166,60,-170,120,-160,128,-72,287,-63,474,-49]]]
  };
}

export function rows({ pi, white, drum, post, dome, sag, rings, orange, cjr }){
  function jatiluhur(k){
    const {box,shape}=k,glory=rings[+!!k.detail],top=74.5,blue=0x2f73c4,yellow=0xe7b322,salmon=0xd98362,rock=0x84786a,concrete=0xb7b1a4;
    embankment({...k,ground:(u,v)=>k.ground(u,v+sag(u)),m:Object.create(k.m,{vertex:{value:(x,y,z,...r)=>k.m.vertex(x,y,z+sag(x),...r)}})},
      {from:-614,to:592,top,width:11,up:{run:2.8,colors:[rock,0x807467]},down:{run:2.35,colors:[0x68833f,0x8b806f,0x877b6b,0x8a7f6b,0x68833f,0x627d3c,0x6c8742,0x657f3e,0x6f8944,0x67813f,0x6d8742]},road:0x6d7176});
    for(let u=-600;u<580;u+=k.detail?20:100){
      const w=k.detail?20:100,a=[u,sag(u)],b=[u+w,sag(u+w)],yaw=Math.atan2(a[1]-b[1],w),f=k.frame(u+w/2,(a[1]+b[1])/2,yaw);
      for(const s of [-1,1])f(0xd3cdbf,0,top+.45,s*5.1,w,.9,.45);if(k.detail)f(0xf4f4ee,0,top+.1,0,9,.12,.25);
    }
    // Pale drains on the grass side: the long wall and two berms.
    const slope=(u,v)=>top-(v-sag(u)-5.5)/2.35;
    const line=(q,r,c)=>{for(let i=1;i<q.length;i++)for(let j=0,n=Math.ceil(Math.abs(q[i][0]-q[i-1][0])/20);j<n;j++){const P=t=>{const u=q[i-1][0]+(q[i][0]-q[i-1][0])*t/n,v=q[i-1][1]+(q[i][1]-q[i-1][1])*t/n;return [u,Math.max(slope(u,v),k.ground(u,v))+.3,v];};k.beam(c,P(j),P(j+1),r);}};
    line([[428,111],[413.6,104],[104.8,40.2],[24.6,35.7]],.9,0xf0eee6);
    for(const [y,a,b] of [[33,-230,300],[13,-120,230]]){const q=[];for(let u=a;u<=b;u+=20)q.push([u,sag(u)+5.5+(top-y)*2.35]);if(k.detail)line(q.filter(([u,v])=>k.ground(u,v)<y-.5),.45,0xb9b59c);}
    // The spillway ring: sill, dark funnel, posts, big round piers and the deck.
    const cx=60.4,cz=-115.4,piers=[[11.6,46.4],[-20.4,38.4],[-38.4,-20.6],[-17.4,-42.1],[5.6,-48.6],[35.6,-34.6],[49.6,-3.6],[43.6,21.9]].map(([u,v])=>Math.atan2(u,v));
    const on=(a,r)=>[cx+Math.sin(a)*r,cz+Math.cos(a)*r];
    shape(glory.base,concrete,cx,0,cz,1,1,1);shape(glory.sill,0xd9ab2b,cx,0,cz,1,1,1);shape(glory.cone,0x9b7a62,cx,0,cz,1,1,1);shape(glory.deck,0xc9bfa9,cx,0,cz,1,1,1);
    shape(drum,0x1c2326,cx,62.6,cz,37,.4,37);box(0xb06a48,cx,63.2,cz,3,1.4,34);
    for(let i=0;i<48;i++){
      const a=i*pi/24,f=k.frame(cx,cz,a),near=piers.some(b=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))<.075);
      if(!near&&i%2)f(0x8b857a,0,70,42.6,.8,6.2,5);
      if(k.detail){f(blue,0,75.6,46.7,6.15,.12,.12);f(blue,0,75,46.7,6.15,.1,.1);f(blue,0,75.6,40,5.3,.12,.12);for(const s of [-.5,0,.5])f(blue,s*6,75,46.7,.12,1.2,.12);}
      else if(i%2)f(blue,0,75.1,46.4,12.2,1,.16);
      const d=a>pi?a-2*pi:a;if(d>piers[1]+.06&&d<piers[0]-.06)f(0xd8a63a,0,70,45.6,6,5.8,.4);
    }
    piers.forEach((a,i)=>{const [u,v]=on(a,47.2);shape(k.detail?drum:post,salmon,u,66,v,7.6,20,7.6);if(k.detail)shape(drum,concrete,u,60.6,v,7.75,5,7.75);k.frame(cx,cz,a)(salmon,0,68.6,43.4,7.4,14.8,7);shape(k.detail?drum:post,0xc9bfa9,u,76.1,v,7.9,.3,7.9);
      if(i<1){const f=wall(u,v,a,7);sign(k,f,'WADUK SERBAGUNA',72.6,.8,'#ffd23c',3.9);sign(k,f,'IR. H. DJUANDA',71.2,.8,'#ffd23c',3.9);}});
    // Blue truss bridge from the crest.
    for(const s of [-1,1]){const A=[57.7+s*1.5,-69],B=[56.2+s*1.5,-35];
      for(const y of [74.4,76.8])k.beam(blue,[A[0],y,A[1]],[B[0],y,B[1]],.2);
      for(let i=0;i<9;i++){const q=t=>[A[0]+(B[0]-A[0])*t/9,A[1]+(B[1]-A[1])*t/9],a=q(i),b=q(i+1);k.beam(blue,[a[0],i%2?74.4:76.8,a[1]],[b[0],i%2?76.8:74.4,b[1]],.12);}}
    k.frame(56.95,-52,.044)(0x8d9398,0,74.45,0,2.8,.2,34);
    // Two yellow cranes on the deck.
    const crane=(a,h,jib,back,yaw)=>{const [u,v]=on(a,43.4),y=74.4,e=[Math.sin(yaw),Math.cos(yaw)],n=k.detail?Math.round(h/2.4):2;
      for(const s of [-1,1])for(const t of [-1,1])k.beam(yellow,[u+s,y,v+t],[u+s,y+h,v+t],.16);
      for(let i=0;i<n;i++)for(const s of [-1,1]){k.beam(yellow,[u-s,y+i*h/n,v+s],[u+s,y+(i+1)*h/n,v+s],.09);k.beam(yellow,[u+s,y+i*h/n,v-s],[u+s,y+(i+1)*h/n,v+s],.09);}
      const P=(d,z,o=0)=>[u+e[0]*d+e[1]*o,y+z,v+e[1]*d-e[0]*o];box(yellow,u,y+h+.6,v,2.6,1.4,2.6);box(white,...P(1.8,h+.4,1.2),1.4,1.8,1.4);
      for(const o of [-.6,.6])k.beam(yellow,P(-back,h+1.4,o),P(jib,h+1.4,o),.14);k.beam(yellow,P(-back,h+2.8),P(jib,h+2),.14);for(let d=-back;d<jib;d+=k.detail?2.4:99)k.beam(yellow,P(d,h+1.4,.6),P(d+1.2,h+2.5),.07);
      k.beam(yellow,P(0,h+1),P(0,h+6),.3);if(!k.detail)return;k.beam(0x7a6a30,P(0,h+6),P(jib*.8,h+2.1),.06);k.beam(0x7a6a30,P(0,h+6),P(-back,h+2.6),.06);
      box(0x8f8f88,...P(-back+1,h+.6),2,2,2);k.beam(0x3b3b3b,P(jib*.7,h+1.4),P(jib*.7,h-5),.05);};
    crane(3.02,15,24,9,2.2);crane(-.14,5,12,5,-1.9);
    // Outlet works and the round vents at the toe.
    const g=(u,v)=>k.ground(u,v),y1=Math.max(g(11,173),0);
    k.frame(11.3,173.4,-.27)(0xe9e6dc,0,y1+4,0,18,9,17);k.frame(11.3,173.4,-.27)(0xbdb9ad,0,y1+8.8,0,19,.8,18);k.frame(47,172,-.27)(orange,0,y1+3.5,0,11,1,8);k.frame(34,171,-.27)(concrete,0,y1+1,0,38,5,9);
    for(const [u,v] of [[17,152],[12,160]]){shape(drum,0x8f948f,u,y1+2.6,v,7,7,7);shape(dome,0xa9ada8,u,y1+6,v,7,2.4,7);}
  }

  return [
    {id:'jatiluhur',group:cjr,name:'Bendungan Jatiluhur',alias:['Waduk Jatiluhur','Waduk Ir. H. Djuanda'],kind:'landmark',h:102,pad:4,base:40,draw:jatiluhur,view:{zoom:420,bearing:28,pitch:30}}
  ];
}
