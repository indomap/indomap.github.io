import { mass } from '../../../src/models/state-companies/kit.js';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    gerbongMaut:[773256,191551,2.77,51.6,25,10,[[24.5,2.1,19.8,8.8,16.4,11.4,-16.7,11.8,-26.7,2,-27.1,-1.6,-22.5,-8.8,-17.9,-12.3,17.4,-13.2,21.4,-9.5,23,-6.2,24.5,-3]]]
  };
}

export function rows({ group, pi, sides, white, drum, ball, bead, cone, crown }){
  // One bronze fighter of the monument; `arms` are [elbow, hand] on both sides.
  function fighter(k,x,y,z,yaw,{arms,kneel=0,hat,bow,gun}){
    const {beam,shape}=k,ink=0x26282a,c=Math.cos(yaw),s=Math.sin(yaw),h=kneel?.62:1;
    const at=([u,b,v])=>[x+u*c+v*s,y+b,z-u*s+v*c];
    for(const t of sides){
      beam(ink,at([t*.16,.95*h,0]),at([t*.24,.5*h,kneel&&t>0?.45:.08]),.13);beam(ink,at([t*.24,.5*h,kneel&&t>0?.45:.08]),at([t*.27,0,kneel&&t>0?.4:-.05]),.1);
      const [e,w]=arms[t<0?0:1];beam(ink,at([t*.27,1.5-1+h,0]),at(e.map((v,i)=>i===1?v-1+h:v)),.08);beam(ink,at(e.map((v,i)=>i===1?v-1+h:v)),at(w.map((v,i)=>i===1?v-1+h:v)),.07);
    }
    beam(0x303336,at([0,.85*h,0]),at([0,h+.55,.04]),.25);
    const [a,b,d]=at([0,h+.78,.06]);shape(bead,0x303336,a,b,d,.3,.36,.32);
    if(hat)shape(cone,ink,a,b+.2,d,hat,.26,hat);
    if(bow)for(let i=0;i<6;i++){const q=t=>at([-.75+.32*Math.cos(t),h+.4+Math.sin(t)*.85,.5]);beam(ink,q(-1.3+i*.43),q(-.87+i*.43),.035);}
    if(gun)beam(ink,at(gun[0]),at(gun[1]),.05);
  }

  // Monumen Gerbong Maut: a black goods van above a group of fighters, on a small
  // island in the road north of the regent's office. The front faces the square.
  function deathWagon(k,p){
    const {box,beam,detail,tree}=k,lite=new Map([[drum,crown],[ball,bead]]),shape=(g,...a)=>k.shape(detail?g:lite.get(g),...a),black=0x2a2d30,coal=0x3b3e40,marble=0xddd0b0,ash=0xb9b4aa,X=2.4;
    mass(k,p.path,0,.3,{style:'plain',wall:0xe9ecee,roof:0xb9a084,parapet:0});
    p.path.forEach((a,i)=>{
      const b=p.path[(i+1)%p.path.length],len=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.round(len/(detail?1.6:4))),yaw=Math.atan2(a.y-b.y,b.x-a.x);
      for(let j=0;j<n;j++){
        const t=(j+.5)/n,x=a.x+(b.x-a.x)*t,z=a.y+(b.y-a.y)*t;
        k.frame(x*.985,z*.97,yaw)(j%2?white:0x2a62b4,0,.28,0,len/n,.5,.36);
        // Sharpened bamboo along a black rail.
        if(detail)for(let m=0;m<4;m++){const e=(j+(m+.5)/4)/n,u=(a.x+(b.x-a.x)*e)*.92,v=(a.y+(b.y-a.y)*e)*.87,h=1.1+.35*Math.sin(e*len*1.1);beam(0xd58a34,[u,.3,v],[u,.3+h,v],.07);}
        k.frame(x*.92,z*.87,yaw)(0x202224,0,.6,0,len/n*.93,detail?.12:.8,.08);
      }
    });
    // Plinth: marble front, maroon band, grey flanks that lean outwards.
    box(marble,X,1.45,1,8.2,2.3,7);box(0x7c3a30,X,2.95,.7,7.6,.75,6.6);
    for(const s of sides){
      const q=(u,y,v)=>[X+s*u,y,v],a=[q(3.9,.3,4.2),q(7,.3,4.2),q(5.9,3.4,3.4),q(3.7,3.4,3.4)],b=a.map(([x,y,v])=>[x,y,1-(v-1)]);
      facet(k,ash,a,[0,0,1]);facet(k,ash,b,[0,0,-1]);facet(k,0xa7a299,[a[1],b[1],b[2],a[2]],[s,.3,0]);facet(k,0xc6c1b6,[a[3],a[2],b[2],b[3]]);facet(k,0xa7a299,[a[0],b[0],b[3],a[3]],[-s,0,0]);
    }
    shape(ball,black,X-2.2,1.5,4.5,2.1,2.1,.25);box(0x9aa0a4,X-2.2,1.5,4.7,1.4,.8,.12);
    box(white,X+1.5,1.75,4.6,4.1,.65,.14);box(white,X+2.5,2.25,4.6,2.1,.42,.14);
    sign(k,wall(X,4.68,0,8),'GERBONG MAUT',1.74,.45,'#17191a',.05,1.5);sign(k,wall(X,4.68,0,8),'MONUMEN',2.24,.34,'#17191a',.05,2.5);
    // Rock, van with its ribbed barrel roof, and the fighters in front.
    for(const [x,z,w,h,d] of [[0,1.8,7,1,4],[-2,2.6,3,1.1,2.4],[1.8,2.4,3.4,1.2,2.6]])shape(ball,0x35332f,X+x,3.4,z,w,h,d);
    box(black,X,5.35,-.8,6,2.3,2.5);box(coal,X,4.15,-.8,6.3,.22,2.2);
    for(let i=0;i<8;i++){
      const f=j=>[Math.cos(j*pi/8)*1.45,6.45+Math.sin(j*pi/8)*.75],[a,b]=f(i),[c,d]=f(i+1);
      facet(k,i%2?0x45484a:0x35383a,[[X-3.15,b,a-.8],[X+3.15,b,a-.8],[X+3.15,d,c-.8],[X-3.15,d,c-.8]],[0,1,a+c]);
    }
    for(const s of sides){
      const e=[...Array(9)].map((_,j)=>[X+s*3.12,6.45+Math.sin(j*pi/8)*.75,Math.cos(j*pi/8)*1.45-.8]);facet(k,black,e,[s,0,0]);
      if(detail)for(const v of [-1.5,-.1]){beam(coal,[X+s*3,4.15,v],[X+s*3.55,4.15,v],.09);shape(ball,black,X+s*3.55,4.15,v,.12,.36,.36);}
      for(const v of [-1.6,0])beam(black,[X+s*1.9,3.75,v-.08],[X+s*1.9,3.75,v+.08],.42);
    }
    if(detail){
      for(let i=0;i<22;i++)box(0x2d3032,X-3+i*.286,6.86,.33,.09,.1,.5);
      for(const u of [-3,-.85,.85,3])box(coal,X+u,5.35,.5,.14,2.3,.1);box(coal,X,6.45,.5,6.1,.12,.12);
      beam(0x55595b,[X+.2,7.1,-.8],[X+.2,8.7,-.8],.03);
      const hold=[[-.5,1.15,.2],[-.1,1.1,.5]],aim=[[.5,1.3,.2],[.8,1.2,.5]],up=[[.5,1.85,.1],[.6,2.4,.2]],wide=[[-.6,1.45,.1],[-.95,1.45,.3]];
      [[-2.7,2.7,-.3,{kneel:1,arms:[wide,aim]}],[-2,2.1,.1,{arms:[hold,aim],hat:.6}],[-1.2,2.9,-.1,{arms:[hold,aim],gun:[[-.7,.7,.5],[.8,1.7,.5]]}],[-.1,3.2,0,{kneel:1,arms:[wide,aim],bow:1}],
        [.5,2,.2,{arms:[wide,up],hat:.7,gun:[[.6,2.2,.2],[.9,3,.2]]}],[-.4,1.8,0,{arms:[[[-.5,1.8,0],[-.6,2.3,.1]],aim],gun:[[-.6,1.2,.1],[-.6,3.1,.1]]}],[1.3,2.9,.3,{arms:[wide,up],hat:.45}],[2.3,2.8,.4,{arms:[hold,aim],gun:[[-.5,.9,.5],[1.4,1.3,.5]]}]]
        .forEach(([x,z,yaw,o])=>fighter(k,X+x,3.8,z,yaw,o));
    }else for(let i=0;i<6;i++)box(black,X-2.6+i,4.7,2.6,.55,1.8,.5);
    // Gate, palm in its round bed and shrubs.
    for(const s of sides){box(0x202224,X+s*2.2,1,9.6,.16,1.4,.16);box(0x202224,X+s*1.1,1.65,9.6,2.2,.12,.12);}
    shape(drum,0xa9a496,13,.7,.3,6,.8,6);shape(drum,0x6f8f47,13,.85,.3,5.4,.8,5.4);
    beam(0x8f8068,[13,1,.3],[13,5.6,.3],.2);
    for(let i=0;i<8;i+=detail?1:2){const a=i*pi/4,q=(r,y)=>[13+Math.sin(a)*r,y,.3+Math.cos(a)*r];beam(0x5d8a3c,q(0,5.6),q(1.4,6.4),.16);beam(0x4f7d38,q(1.4,6.4),q(2.8,5.3),.1);}
    shape(drum,0xcdbfa6,-10.8,.36,0,9,.24,9);
    for(const [x,z] of [[-19,-2],[-17,4],[19,-3]])tree(x,z,3.4);
  }

  return [
    {group,id:'gerbongMaut',name:'Monumen Gerbong Maut',alias:['Gerbong Maut Bondowoso','Tugu Gerbong Maut'],kind:'landmark',h:9,draw:deathWagon,view:{zoom:52,bearing:160,pitch:38,scaled:false}}
  ];
}
