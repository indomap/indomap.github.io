import { at, sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, raised, row, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    makamImogiri:[394062,192252,-0.3330,300.3,164,16,[[114.8,53.4,171.3,48.7,177.2,-23.2,48.4,-28.4,44.3,-52.4,28.3,-71.2,33.2,-84.5,21.6,-99.5,6.2,-98.4,-4.8,-87.2,-5.2,-67,-19.6,-56.7,-21.9,-32.6,-100.7,-40.3,-113,-32.9,-119.4,12.7,-123.1,44.7,-105.3,53.4,-25.6,57.5,9.6,64.4,45.3,60.5]]],
    tanggaImogiri:[394015.7,192368.7,-1.2500,163.5,144.2,4,[[78.6,72.1,62.1,55,39,35.8,20.3,15.9,16.5,8.3,-7.4,-2.3,-34.1,-26.5,-53.1,-42.2,-81.7,-67,-77.9,-72.1,-49.3,-47.3,-30.3,-31.5,-3.6,-7.3,20,4.2,25.1,11.1,42.8,30.7,65.9,50,81.7,65.8]]],
    pantaiParangtritis:[386800,203811,-.3069,512,155,9,[[-250,-6,-210,-34,-150,-50,-80,-50,-68,-3,-28,-3,-18,-64,40,-52,95,-46,240,-34,255,3,235,32,200,50,135,40,75,46,0,75,-105,92,-215,64]]],
    masjidPajimatan:[393957.5,192470.5,.06,26,24,14,[[-13,-12,13,-12,13,12,-13,12]]]
  };
}

export function rows({ group, gold, pyramid, cone, rock, disc, range, both, onGround, lane, range2 }){
  // Imogiri, y 0 at 130 m: walled courts of the royal graves along the ridge, the
  // split brick gate and the long stair down to the mosque of Pajimatan.
  function imogiri(k,p){
    const {box}=k,brick=0x8e4a34,old=0x6f3d2e,roof=0x9c4a34,tiled=0x7d3e30,top=(x,z,w,d)=>Math.max(...[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4],[0,0]].map(([a,b])=>k.ground(x+a*w,z+b*d)))+.3;
    const court=(x,z,w,d,c,h=2.2)=>{const y=top(x,z,w,d);box(0xa79e8e,x,y-3.8,z,w,8,d);both(s=>{box(c,x,y+h/2,z+s*d/2,w+.6,h,.7);box(c,x+s*w/2,y+h/2,z,.7,h,d);if(k.detail){box(0xcfc6b2,x,y+h+.12,z+s*d/2,w+1,.3,1);box(0xcfc6b2,x+s*w/2,y+h+.12,z,1,.3,d);}});return y;};
    // A tomb house: walls and a roof in two steps.
    const house=(x,z,w,d,y,c,w1=0xe8dfcb)=>{box(w1,x,y+1.7,z,w-2,3.4,d-2);if(k.detail)row(k,wall(x,z+d/2-1,0,w-3),3,y+.3,1.4,2.4,{color:0x5a3a26});hipped(k,x,z,w-2,d-2,y+3.4,1.5,c,{over:1,cut:.5,eave:0x5a3a26});hipped(k,x,z,w/2,d/2,y+5.1,3,c,{over:.3,eave:0x5a3a26});};
    // Sultan Agung on the summit, the courts of Surakarta in the west and of Yogyakarta in the east.
    let y=court(10.8,-82,21,22,0x8a8378,2.8);house(10.8,-83,13,13,y,roof);
    y=court(30.5,-43.4,19,25,brick);house(30.5,-46,15,15,y,roof);y=court(-29,-22.8,23,24,brick);house(-29,-25,18,15,y,roof);
    y=court(-59,-20.8,25,25,brick);both(s=>house(-59+s*6,-23,12,17,y,roof));y=court(-93.5,-19.5,31,26,0x9a9488);house(-93.5,-20,27,21,y,0x8f9498);
    y=court(72.8,-22,21,23,brick);house(72.8,-24,17,16,y,0xc0603a);y=court(96.9,-16.6,17,18,0x8a8378);house(96.9,-18,12,12,y,0x55504d);y=court(50.7,-18.6,18,18,brick);house(50.7,-20,14,13,y,0x5d5652);
    // The new eastern garden: white walls in steps down the slope.
    for(const u of [127.5,158.5]){y=court(u,-10,30.6,27,0xe9e6dc);k.box(0xbcae92,u,y+.12,-10,28,.2,24);hipped(k,u,-10,9,9,y+3.2,3.2,0x4e4a48,{over:.6});both(s=>both(t=>box(0x5a3a26,u+s*4,y+1.6,-10+t*4,.4,3.2,.4)));}
    range(4,i=>{const v=9.4+i*10.4;for(const u of [127.5,158.5]){const y=top(u,v,30,10);box(0xb0a48c,u,y-3.9,v,30.6,8,10.2);box(0xf0eee6,u,y+.4,v+5,30.8,2.2,.6);both(s=>box(0xf0eee6,u+s*15.3,y+.5,v,.6,2,10.4));if(i===2)hipped(k,u,v,22,6.4,y+2.6,1.6,0x4e4a48,{over:.3});}});
    const small=[-105,7,-80,-1,-86,34,-72,30,-80,44,-58,41,-33,26,-21,42,-54,17,30,6,45,15,58,14,49,31,65,34,77,34,92,15,91,36,85,1,103,28,18,2,-14,-6,12,40,30,38];
    range(small.length/2,i=>{const x=small[2*i],z=small[2*i+1],w=7.4+i%3*1.4,y=top(x,z,w,7);box(i%4?0xd9cdb6:brick,x,y,z,w-1,5,6);hipped(k,x,z,w-1,6,y+2.5,2.2,i%3?roof:tiled,{over:.7,eave:0x5a3a26});});
    // Outer wall in front.
    const rim=[[-105,53],[-65,55.5],[-26,57],[-6,58]],rim2=[[6,61],[45,60],[78,55],[111,53]];for(const l of [rim,rim2])range(l.length-1,i=>{const [a,b]=[l[i],l[i+1]],n=k.detail?5:1;range(n,j=>{const q=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],u=q(j/n),v=q((j+1)/n),h=Math.max(k.ground(...u),k.ground(...v));lane(k,u,v,.8,h-.4,4,0xcfcabd);});});
    // Supit Urang: two stepped blades of old brick, and the pavilion behind.
    const gx=.9,gz=19.6,gy=top(gx,gz,12,6);box(0x8f877a,gx,gy-2.9,gz,15,6,7);
    both(s=>{const n=k.detail?9:4;range(n,i=>{const t=i/n,w=3.5*(1-t)**.75+.7,h=6.4/n;box(i%2?old:brick,gx+s*(1.1+w/2),gy+h*(i+.5),gz,w,h+.01,2.6-t*1.1);if(k.detail)box(0x5c4a40,gx+s*(1.1+w/2),gy+h*(i+1)-.1,gz,w+.35,.2,2.9-t*1.1);});box(0xd8d0c0,gx+s*3,gy+.9,gz+1.36,1.3,1.2,.12);box(brick,gx+s*6.6,gy+1,gz,3.6,2.4,1);box(old,gx+s*8.5,gy+1.4,gz,.9,3.2,1.2);});
    hipped(k,gx,gz-6.5,4.4,3.6,gy+2.5,1.8,0xc98a8c,{over:.5,cut:.8,eave:0x6a4630});both(s=>both(t=>box(0x6a4630,gx+s*2,gy+1,gz-6.5+t*1.6,.25,3,.25)));
    // The stair, never steeper than the hill under it.
    const path=[[-6.8,250],[-11.7,232.7],[-12,228],[-8.4,207.7],[-7.1,178],[-2.7,151.6],[.3,143.6],[-5.1,118],[-2.2,82.4],[-1,57.5],[.9,23.4]],leg=path.slice(1).map((b,i)=>Math.hypot(b[0]-path[i][0],b[1]-path[i][1])),all=leg.reduce((a,b)=>a+b),m=k.detail?150:40;
    const point=t=>{let d=t*all,i=0;while(i<leg.length-1&&d>leg[i])d-=leg[i++];const q=d/leg[i],[a,b]=[path[i],path[i+1]];return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];};
    let h=-1e3;const deck=range2(m+1,i=>{const [u,v]=point(i/m);h=Math.max(h,k.ground(u,v)+.35);return [u,h,v];});deck[m][1]=Math.max(deck[m][1],gy);
    range(m,i=>{const [a,b]=[deck[i],deck[i+1]],A=[a[0],a[2]],B=[b[0],b[2]],w=[A,B].map(q=>q);lane(k,...w,5.2,(a[1]+b[1])/2-1.2,2.8,i%2?0xc4bdac:0xb3ac9b);const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,x=(B[1]-A[1])/l*2.9,z=-(B[0]-A[0])/l*2.9;both(s=>k.beam(0xe2ddcf,[A[0]+x*s,a[1]+.9,A[1]+z*s],[B[0]+x*s,b[1]+.9,B[1]+z*s],.36));});
    if(k.detail)range(26,i=>{const [u,v]=point((i+1)/28),s=i%2?1:-1,x=u+s*(7+i%3*2);raised(k,k.ground(x,v)-.3).tree(x,v,9+i%4);});
    // Mosque of Pajimatan: a pyramid roof in two tiers and a front gallery.
    const g=onGround(k,p,'masjidPajimatan'),e=Math.max(...[[-9,-8],[9,-8],[-9,8],[9,8]].map(q=>g.ground(...q)))+.4;
    g.box(0x9c968a,0,e-1.8,0,22,4,20);g.box(0xf1eee4,0,e+1.9,-3,15,3.8,12.6);row(g,wall(0,3.3,0,14),5,e+.3,1.5,2.6,{color:0x4b3a2d});hipped(g,0,-3,15,12.6,e+3.8,2,roof,{over:1.2,cut:.5});hipped(g,0,-3,8.4,7.4,e+6.2,3.6,roof,{over:.5});g.box(gold,0,e+10,-3,.3,1.2,.3);
    hipped(g,0,6.4,16,6,e+3.2,1.4,tiled,{over:.6,cut:.6});range(6,i=>g.box(0xf1eee4,-7.5+i*3,e+1.7,9,.34,3.2,.34));
  }

  // Strip of sand from `inland` to `sea` that slopes down to the sea, five metres below.
  function strand(k,list,dry,wet){
    range(list.length-1,i=>{const [u,a,b]=list[i],[x,c,d]=list[i+1];
      for(const [p,q,h,t,s] of [[null,-14,.3,.26,dry],[-14,0,.26,.18,wet],[0,5,.18,-1.7,wet],[5,11,-1.7,-4.7,wet],[10.4,12.8,-4.66,-4.95,0xeef2ee]]){const z=(v,e)=>e===null?v[0]:v[1]+e;facet(k,s,[[u,h,z([a,b],p)],[x,h,z([c,d],p)],[x,t,z([c,d],q)],[u,t,z([a,b],q)]]);}});
  }

  // Parangtritis: grey volcanic sand, long rows of umbrellas, blue stalls below the
  // casuarinas, pony carts at the water. +v is the sea.
  function parangtritis(k){
    const {box,beam}=k,sand=0xa79a86,shore=[[-250,2],[-233,18],[-215,33],[-180,55],[-140,72],[-105,82],[0,69],[75,40],[135,34],[165,35],[195,27],[225,14],[255,1]],sea=u=>{const i=Math.max(1,shore.findIndex(q=>q[0]>=u)),[a,b]=[shore[i-1],shore[i]];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0]);};
    const us=[-250,-233,-215,-180,-140,-105,-85,-70,-50,-28,-15,0,25,50,75,105,135,170,200,220,235,248,255],inner=u=>u<-240||u>250?-1:u>-80&&u<-20?-2:u<-80?-34:-30;
    strand(k,us.map(u=>[u,inner(u),Math.max(sea(u),inner(u)+3)]),sand,0x776d62);
    // The red beach name stands on low piers above the sand.
    for(let i=-2;i<=2;i++)box(0x655953,i*5,1.15,-16,.38,1.8,.38);
    box(0x877468,0,2,-16,23,.32,.55);
    sign(k,wall(0,-16,0,23),'PARANGTRITIS',3.43,3.15,'#d83c24',.31);
    // Umbrellas with mats, as they stand in rows on the photograph from above.
    const hues=[0xf2e8cf,0xe8c84a,0xd8573f,0x3f8fc0,0xf0ead8],cap=k.detail?cone:pyramid;
    for(const [a,b,c,d,n] of [[-104,66,-58,66,17],[-56,66,-1,55,19],[2,44,27,34,9],[35,25,59,22,9],[69,22,135,12,20]])range(k.detail?n:n/3|0,i=>{const t=i/(k.detail?n-1:(n/3|0)-1),u=a+(c-a)*t,v=b+(d-b)*t+Math.sin(i*2.4)*.5;
      box(0xe9e2d2,u,1.1,v,.1,2.2,.1);k.shape(cap,hues[i*7%5],u,2.5,v,2.9,.9,2.9);if(k.detail)box(i%2?0x5f7f9a:0xb4553c,u,.42,v+1.2,1.7,.1,1.4);});
    // Stalls under blue sheets, casuarinas behind.
    const stalls=[-139,-41,-128,-42,-116,-45,-59,-27,-22,-58,-13,-54,-3,-48,6,-46,15,-44,25,-45,37,-42,52,-37,70,-38,84,-40,132,-30,160,-30,190,-28,-165,-38,-190,-32];
    range(stalls.length/2,i=>{const u=stalls[2*i],v=stalls[2*i+1],f=k.frame(u,v,(i%3-1)*.14),c=i%5===2?0xd9643f:i%2?0x2f50b8:0x3a63c8;for(const a of [-3.2,3.2])for(const b of k.detail?[-2,2]:[])f(0x7a5a3c,a,1.4,b,.16,2.8,.16);f(c,0,2.75,1.1,7.6,.14,2.7);f(i%2?0x2846a4:0x3158b8,0,3,-1.2,7.6,.14,2.6);f(0x8a6a48,0,.55,.4,5.6,.9,1);});
    range(k.detail?38:12,i=>{const n=k.detail?38:12,u=-205+i*430/n;if(u>-85&&u<-15)return;const v=(u<-80?-45:u<40?-60:-50)+i%3*3,h=8+i%4;if(v<-52&&u<-20)return;box(0x6a4f3a,u,h*.25,v,.4,h*.5,.4);k.shape(cone,i%2?0x3d6240:0x4b7348,u,h*.62,v,4.6,h*.8,4.6);});
    // Pony carts with a scalloped roof.
    for(const [u,v,yaw] of [[-120,74,.3],[-30,52,2.9],[14,58,.2],[50,34,-.2],[100,26,3],[150,28,.1],[-72,76,.1]]){const f=k.frame(u,v,yaw),P=(a,y,b)=>{const [x,z]=at({x:u,z:v,yaw},a,b);return [x,y,z];},c=u%4?0x2f7a48:0xb23a32;
      f(c,-1.5,1.25,0,2,.6,1.3);f(0x2b2622,-1.5,1.65,0,1.7,.3,1.1);f(0xe3b93c,-1.4,2.95,0,2.7,.14,1.7);f(c,-1.4,2.8,0,2.8,.16,1.8);for(const a of [-2.3,-.6])both(s=>f(0xe3b93c,a,2.1,s*.6,.07,1.5,.07));
      both(s=>{k.shape(disc,0x8a2f28,...P(-1.5,.85,s*.8),1.5,1.5,.1,yaw);k.beam(c,P(-.6,1.1,s*.45),P(2.1,1.3,s*.4),.06);});
      f(0x7a4a2c,1.6,1.5,0,1.5,.62,.52);k.beam(0x7a4a2c,P(2.2,1.6,0),P(2.75,2.35,0),.22);f(0x6b3f25,2.95,2.4,0,.55,.28,.26);for(const a of [1,2.2])both(s=>f(0x5f3a24,a,.7,s*.18,.14,1.1,.14));}
    if(k.detail)range(44,i=>{const u=-170+i*8.2+Math.sin(i*5)*3,v=sea(u)-6-Math.abs(Math.sin(i*3.1))*26,c=[0xd24b3e,0x2e6fb0,0xf1eee6,0xe3b93c,0x3c3c44][i%5];box(0x3a3f4c,u,.65,v,.34,.8,.26);box(c,u,1.3,v,.46,.6,.3);k.shape(rock,0x8a6248,u,1.78,v,.28,.32,.28);});
  }

  return [
    {group,id:'makamImogiri',base:130,name:'Makam Raja-Raja Imogiri',alias:['Makam Imogiri','Pajimatan Imogiri','Makam Sultan Agung'],kind:'culture',h:14.2,parts:['tanggaImogiri','masjidPajimatan'],pad:2,draw:imogiri,view:{zoom:190,bearing:-10,pitch:33}},
    {group,id:'pantaiParangtritis',name:'Pantai Parangtritis',alias:['Parangtritis'],kind:'park',h:12,pad:4,draw:parangtritis,view:{minY:-6,zoom:119,bearing:17,pitch:20}}
  ];
}
