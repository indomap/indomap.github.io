import * as THREE from 'three';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { grow, mass, vec, walls } from '../../../src/models/state-companies/kit.js';
import { facet, hipped, pitched, round, row, steps, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    lawangSewu:[395692,88733,-1.6302,88.6,66.3,36,[[-6.8,23.7,-6.6,31.3,15.6,31.3,15.8,23.9,41.2,-3.1,25.6,-20.5,6.4,-.7,-30.5,-34.9,-47.3,-16.9]]],
    tuguMuda:[395564.81,88778.64,0,38,38,15,[[25.4,-6.4,24.0,0.9,19.8,7.0,13.7,11.2,6.4,12.6,-0.9,11.2,-7.0,7.0,-11.2,0.9,-12.6,-6.4,-11.2,-13.7,-7.0,-19.8,-0.9,-24.0,6.4,-25.4,13.7,-24.0,19.8,-19.8,24.0,-13.7]]],
    blenduk:[397573.6,86991,0.0228,31.1,38.8,27,[[-11.4,-4.8,-15.2,-4.8,-15.1,4.1,-11.3,4.1,-3.7,10.3,-3.7,11.8,-8.8,11.9,-8.7,16.2,-3.6,16.2,-3.6,21.2,5,21.1,5,16.1,11,16,10.9,11.2,4.9,11.2,4.9,10.2,11.5,2.5,11.6,1.4,15.9,1.3,15.7,-5.4,11.4,-5.3,11.1,-6.4,3.6,-12.5,3.5,-17.6,-4,-17.5,-3.9,-12.4,-5.3,-12.1]]],
    tawang:[397612.83,86586.27,0.696,178.2,33.4,23,[[-89.1,-16.7,-88.9,5.8,-60.8,5.8,-60.8,10.4,4.7,10.4,4.8,16.7,23.1,16.7,23.1,10.1,89.1,10.1,88.9,-16.7]]],
    samPooKong:[394357.93,90086.70,0.9716,53.6,74.9,25,[[-55.1,-45.9,-16.9,-45.9,-10,-20,-1.5,0,-20,9,-20.5,29,-42.5,29,-42.5,10,-55.1,-6]]],
    majt:[399599.36,88719.43,1.1404,79,186,63,[[-30.5,-98,27,-98,30,-46,45,-46,45,41,37,67,17,79,15,88,-7,88,-6,79,-27,67,-34,41,-30.5,28]]],
    tanjungEmas:[397191.45,84654.37,2.3053,104.6,43.4,12,[[-12.1,-20.7,-12.7,-21.6,-21.8,-21.7,-21.7,-20.7,-49.6,-20.3,-52.3,-4.4,-51.8,15.9,-42.1,16.1,-42.5,21.7,-33,21.7,-32.8,16.2,33.1,16.6,33,21.7,42,21.4,42.1,15.8,51.2,16,52.3,-20.5]]],
    srgTerminal:[391751.31,86801,2.4397,323,112,21,[[-161,-1,-94,-1,-70,4,-59.5,4,-59.5,-46.5,59.5,-46.5,59.5,4,75,4,99,-1,162,-1,162,49.5,98,49.5,66,40,59,40,59,50,20,50,20,62,-22,62,-22,50,-51,50,-59,40,-80,40,-96,49.5,-161,49.5]]]
  };
}

export function rows({ group, pi, white, glass, dark, steel, tile, rust, red, black, post, octagon, cone, spike, leaf, half, disc, lathe, bulb, turned, around, ngon, plain, site }){
  // Hipped house of one or two floors.
  function house(k,x,z,w,d,h,yaw,roof=tile,rise=Math.min(w,d)*.32,paint=white){
    k=turned(k,x,z,yaw);
    k.box(paint,0,h/2,0,w,h,d);
    hipped(k,0,0,w,d,h,rise,roof,{over:1});
    for(let i=0;i<4;i++){
      const f=i%2?wall((i-2)*w/2,0,(i-2)*pi/2,d):wall(0,(1-i)*d/2,i*pi/2,w);
      for(let y=1;y<h-2;y+=4)row(k,f,Math.max(1,Math.round(f.len/(k.detail?4:9))),y,1.4,2.2,{color:glass});
    }
  }

  // Lawang Sewu. Long wings of two galleries: arches below, columns above, then a
  // verandah roof, a row of attic windows and the main roof with its vents.
  function wing(k,x,z,len,wide,yaw,{roof=tile,vents=5,big=false,ends=[1,1]}={}){
    k=turned(k,x,z,yaw);
    const {box}=k,b=wide/2,n=Math.round(len/(k.detail?4.4:22));
    box(white,0,2.9,0,len,5.8,wide);
    box(0xa8834f,0,.5,0,len+.16,1,wide+.16);
    box(white,0,8.4,0,len-5,5.4,wide-5.4);
    box(white,0,6.15,0,len+.3,.8,wide+.3);
    hipped(k,0,0,len,wide,10.6,2.7,roof,{over:1,cut:.36,eave:0x51483f});
    box(white,0,13.9,0,len-7.6,2.2,wide-7.6);
    hipped(k,0,0,len-7.6,wide-7.6,15,4.9,roof,{over:.9,eave:0xd8d2c4});
    const sides=[[0,1,len,b],[pi,1,len,b],[pi/2,ends[0],wide,len/2],[-pi/2,ends[1],wide,len/2]];
    for(const [r,on,l,out] of sides){
      if(!on)continue;
      const t=turned(k,0,0,r),m=l===len?n:k.detail?5:2,g=l/m;
      row(t,wall(0,out,0,l),m,.6,g*.72,4.4,{color:0x3b3634,trim:0xffffff,geo:round,depth:.12});
      row(t,wall(0,out-2.7,0,l-5),m,6.7,1.5,3,{color:0x3a3430,trim:0xffffff});
      row(t,wall(0,out-3.8,0,l-8),m*2-1,13.6,1.1,.95,{color:dark});
      for(let i=0;i<=m;i++)t.box(white,(i/m-.5)*(l-.8),8.4,out-.4,.65,4.4,.65);
      if(k.detail)for(let i=1;i<m;i+=2)for(const e of [-.9,.9])t.box(0xcfc8b8,(i/m-.5)*l+e,13.5,out-3.2,.36,2.8,1.1);
    }
    for(let i=0;i<vents;i++){
      const u=(i-(vents-1)/2)*(len-wide)/(vents-1||1),s=big&&(i===0||i===vents-1)?1.8:1;
      k.shape(octagon,0x6b5546,u,19.7+s*.4,0,1.7*s,1.5*s,1.7*s);
      k.shape(cone,rust,u,20.8+s*.95,0,3*s,.9*s,3*s);
    }
  }

  function lawang(k){
    const trim=0x8c8272,red1=0xb5503a;
    wing(k,-18.3,-6.8,55,24.2,-.75,{ends:[0,1]});
    wing(k,20,1.8,37.6,22.8,.788,{ends:[1,0],vents:3});
    wing(k,-1.5,-70.4,84,22.4,.788,{roof:0x86503a,vents:6,big:true});
    house(k,29.6,-52,25,13,8.5,-.79);
    house(k,40.5,-72.4,10,17,5,.14);
    house(k,-47.7,-36.4,25,8.4,5.5,.88);
    const t=turned(k,4.5,0),{box}=t,w=14;
    // Porch, gabled front and the great arch between the towers.
    box(white,0,3,26.6,18,6,8.8);
    row(t,wall(0,31,0,17),5,.4,2.4,4.6,{color:0x3b3634,trim:0xffffff,geo:round});
    box(trim,0,6.1,26.6,18.4,.3,9.2);
    if(k.detail)for(let i=0;i<=20;i++)box(white,(i-10)*.88,6.7,30.9,.26,1,.26);
    box(white,0,7.3,30.9,18,.24,.4);
    box(white,0,9.6,20,w,8,14);
    pitched(t,0,19.4,14.6,w+.8,13.6,5.8,red1,pi/2);
    facet(t,white,[[-w/2,13.5,27.1],[w/2,13.5,27.1],[1.2,19.4,27.1],[-1.2,19.4,27.1]],[0,0,1]);
    for(const s of [-1,1])t.beam(trim,[s*w/2,13.5,27.2],[s*1.1,19.4,27.2],.32);
    t.shape(round,trim,0,7.2,27.05,9.6,8.4,.2);t.shape(round,white,0,7.2,27.2,8.6,7.7,.2);
    row(t,wall(0,27.3,0,8),3,7.2,1.9,3.6,{color:glass,trim,geo:round,step:2.4});
    box(trim,0,20,27.1,2.2,1.4,.8);t.shape(bulb,black,0,20.6,27.1,1.7,2.4,1.7);
    // Lantern hall with its pointed roof, then the stair tower to the court.
    plain(t,ngon(0,14,5.6),12,20.2,white);
    around(turned(t,0,14),8,q=>row(q,wall(0,5.2,0,3.6),2,16.9,.8,2.2,{color:dark}));
    t.shape(octagon,trim,0,20.3,14,12.2,.5,12.2);t.shape(cone,red1,0,23.4,14,12.4,5.8,12.4);t.shape(spike,trim,0,27,14,.3,1.6,.3);
    const bay=vec([[-6,11],[6,11],[6,2],[3,-2.2],[-3,-2.2],[-6,2]]);
    plain(t,bay,0,18.6,white,0xb9c4c6);plain(t,grow(bay,.35),18.3,18.8,trim,0xb9c4c6);
    walls(bay,(a,b,l,x,z,yaw)=>{
      const g=t.frame(x,z,yaw);
      if(k.detail)for(let i=0;i<=4;i++)g(white,(i/4-.5)*(l-.4),19.3,-.1,.7,1,.5);
      if(z<9&&l<9.5)row(t,wall(x,z,yaw,l),1,6,Math.min(3,l*.5),9,{color:glass,trim,geo:round});
    });
    // Twin towers: square shafts, a ring of openings, a tall red dome.
    for(const s of [-1,1]){
      const q=turned(t,s*9.6,23.2),b=q.box;
      b(white,0,7.6,0,7.4,15.2,7.4);b(trim,0,6.1,0,7.7,.35,7.7);b(trim,0,12.3,0,7.8,.5,7.8);b(trim,0,15.3,0,8.1,.6,8.1);
      b(white,0,18.6,0,6.2,6.2,6.2);b(trim,0,21.7,0,6.8,.6,6.8);b(trim,0,22.5,0,6,1.1,6);
      q.shape(octagon,white,0,25.8,0,5.2,5.6,5.2);q.shape(octagon,trim,0,23.2,0,6,.4,6);q.shape(octagon,trim,0,28.5,0,5.7,.45,5.7);
      q.shape(bulb,red1,0,28.7,0,5.5,5,5.5);q.shape(post,trim,0,34.4,0,.22,1.7,.22);q.shape(leaf,trim,0,34,0,.6,.6,.6);
      around(q,4,e=>{
        row(e,wall(0,3.7,0,6),k.detail?2:1,7.6,k.detail?1.1:2.2,2.8,{color:dark,trim:k.detail?trim:undefined,geo:round,step:1.7});
        if(k.detail)row(e,wall(0,3.7,0,6),6,12.8,.6,1.7,{color:0xcfc8b8,geo:round,step:1.05,out:0});
        row(e,wall(0,3.1,0,5),k.detail?3:1,18.4,k.detail?.7:2.6,2.3,{color:dark,step:1.15});
        row(e,wall(0,3.1,0,5),1,1.4,2.2,3.8,{color:dark,trim,geo:round,out:.7});
      });
      around(q,8,e=>e.box(dark,0,26,2.4,.5,2.8,.12));
    }
    box(steel,-3.4,14,30.6,.12,15,.12);box(red,-2.3,20.6,30.6,2,.7,.05);box(0xffffff,-2.3,19.9,30.6,2,.7,.05);
  }

  // Tugu Muda, a candle of stone in a round pond. The heritage office gives 14 m;
  // photographs agree with that rather than with the often quoted 53 m.
  function tugu(k){
    k={...k,small:true};
    const {box,shape}=k,rock=0x4a4640,body=0x8a7a60,n=new THREE.CylinderGeometry(.5,.5,1,40),five=new THREE.CylinderGeometry(.42,.5,1,5).rotateY(pi/5);
    shape(n,0xd2c6b1,6.4,.1,-6.4,37,.2,37);
    shape(n,0x5b5a55,3,.45,-3,25.4,.9,25.4);
    k.m.shape(n,0x2f6f63,3,.98,-3,24.3,.1,24.3,0,true);
    shape(n,0x6d6a62,0,.7,0,15.8,1.4,15.8);shape(n,0xaaa496,0,1.45,0,15,.12,15);
    shape(lathe([[.5,0],[.48,.1],[.33,.4],[.25,.75],[.23,1]],20),rock,0,1.5,0,6.6,2.4,6.6);
    around(k,5,(q,i)=>{q.box(rock,0,2.1,2.5,1.7,1.3,1);q.box(0x6b655b,0,2.2,3.02,1.2,.8,.1);q.beam(rock,[0,2.6,2.6],[0,4,1.1],.35);});
    shape(post,rock,0,4.1,0,3.7,.45,3.7);shape(post,0x5a564f,0,4.55,0,3,.55,3);
    shape(five,rock,0,5.9,0,2.5,2.2,2.5);
    shape(five,body,0,10,0,2.2,6.2,2.2);
    if(k.detail)around(k,5,q=>{for(let i=0;i<5;i++)q.box(i%2?0x776a55:0x9a8a6f,0,7.6+i*1.2,.86-i*.03,.7,.75,.12);q.box(0xb79b52,0,5.9,1.02,.8,.8,.12);});
    shape(five,rock,0,13.2,0,2.3,.5,2.3);shape(five,rock,0,13.6,0,1.8,.4,1.8);
    shape(bulb,0x3a3632,0,13.7,0,1.2,1.4,1.2);
  }

  // Gereja Blenduk: an octagon under a copper dome, two clock towers and a portico.
  function blenduk(k){
    const {box,shape}=k,copper=0x9d4a42,shade=0xdcd8cd,c=turned(k,.1,-1.1),oct=ngon(.1,-1.1,12.3);
    plain(k,oct,0,10.4,white);plain(k,grow(oct,.35),9.4,9.8,shade,white);plain(k,grow(oct,.5),10.4,10.9,white);plain(k,grow(oct,.12),0,1,0xb9b5aa);
    for(const a of [1,3,5,7])row(c,wall(Math.sin(a*pi/4)*11.36,Math.cos(a*pi/4)*11.36,a*pi/4,8),1,2.6,3.2,5.6,{color:glass,trim:shade,geo:round});
    c.shape(post,white,0,11.7,0,19.4,2.2,19.4);
    around(c,8,q=>q.box(glass,0,11.8,9.62,1.7,.9,.3));
    c.shape(new THREE.CylinderGeometry(.5,.5,1,32),shade,0,12.8,0,19.8,.35,19.8);
    c.shape(half,copper,0,12.9,0,18.8,17.6,18.8);
    if(k.detail)around(c,16,q=>{for(let i=0;i<5;i++){const p=t=>[0,12.9+8.85*Math.sin(t),9.45*Math.cos(t)];q.beam(0x843a35,p(i*.29),p(i*.29+.29),.07);}});
    c.shape(octagon,shade,0,21.6,0,4,.6,4);c.shape(octagon,white,0,23.1,0,2.7,2.8,2.7);
    around(c,8,q=>q.box(0x6d6660,0,23.2,1.3,.55,1.8,.1));
    c.shape(cone,copper,0,25.2,0,4.4,1.5,4.4);c.shape(post,dark,0,26.3,0,.12,1.2,.12);
    // Short arms on three sides, the portico on the fourth.
    for(const [x,z,w,yaw] of [[-13,-.4,8.6,-pi/2],[13.3,-2,6.6,pi/2],[-.2,-14.7,7.2,pi]]){
      const q=turned(k,x,z,yaw);
      q.box(white,0,3.6,0,w,7.2,4.6);pitched(q,0,-.4,4.4,w-.6,7.2,1.9,copper,pi/2);
      facet(q,white,[[-w/2,7.2,2.31],[w/2,7.2,2.31],[0,9.6,2.31]],[0,0,1]);
      for(const s of [-1,1])q.beam(shade,[s*w/2,7.2,2.35],[0,9.6,2.35],.2);
      q.box(shade,0,7.1,0,w+.4,.35,5);row(q,wall(0,2.3,0,w),1,1,1.9,4.2,{color:0x4a4d4a,trim:shade,geo:round});
    }
    box(white,.7,4.3,12.6,8.6,8.6,7);
    row(k,wall(.7,16.1,0,7.6),3,.3,1.8,4.6,{color:0x51463c,trim:shade,geo:round});
    for(const [x,z] of [[-6.2,14],[8,13.6]]){
      const q=turned(k,x,z),b=q.box;
      for(const [y,h,w] of [[0,9,5],[9,3.4,4.5],[12.4,4,3.7]]){b(white,0,y+h/2,0,w,h,w);b(shade,0,y+h-.2,0,w+.55,.4,w+.55);}
      b(0xb9b5aa,0,.5,0,5.2,1,5.2);
      q.shape(post,white,0,17.7,0,2.9,2.8,2.9);q.shape(post,shade,0,16.5,0,3.3,.3,3.3);q.shape(cone,copper,0,19.7,0,4,1.3,4);q.shape(leaf,copper,0,20.4,0,.5,.7,.5);
      around(q,4,e=>{
        row(e,wall(0,2.5,0,4),1,2.1,1.5,3.4,{color:0x4a4d4a,trim:shade,geo:round});
        e.beam(shade,[-1.4,6.3,2.6],[0,7.4,2.6],.16);e.beam(shade,[1.4,6.3,2.6],[0,7.4,2.6],.16);
        e.shape(disc,shade,0,10.6,2.3,1.9,1.9,.16);
        e.shape(disc,0x4a4d4a,0,14.4,1.9,2,2,.14);e.shape(disc,0xffffff,0,14.4,1.98,1.7,1.7,.14);
        e.box(black,0,14.75,2.08,.12,.7,.05);e.box(black,.22,14.4,2.08,.5,.12,.05);
        row(e,wall(0,1.4,0,2),1,17,.7,1.7,{color:dark,trim:shade,geo:round,out:0});
      });
    }
    for(let i=0;i<4;i++)for(const z of i%3?[20.4]:[20.4,17.2]){
      const x=.7+(i-1.5)*2.5;
      shape(post,white,x,3.9,z,.95,7,.95);box(white,x,.45,z,1.3,.5,1.3);box(white,x,7.2,z,1.3,.4,1.3);
    }
    box(0xbdb8ac,.7,.12,18.6,9,.24,5);
    box(white,.7,8,18.7,9.2,1.2,4.9);box(shade,.7,8.7,18.7,9.7,.25,5.3);
    pitched(k,.7,16,10.2,9.8,8.8,2.1,copper,pi/2);
    facet(k,white,[[-4.1,8.8,21.22],[5.5,8.8,21.22],[.7,10.8,21.22]],[0,0,1]);
    shape(disc,0x4a4d4a,.7,9.6,21.25,.9,.9,.12);
    sign(k,wall(.7,21.2,0,8),'G.P.I.B. IMMANUEL',8,.72,'#3b3b3b',.06);
  }

  // Semarang Tawang: a tall hipped hall with a white lantern between low wings.
  function tawang(k){
    const {box}=k,cream=0xf0e3c4,brick=0x7b4a3b,grey=0x565c60,roof=0x67372e,old=0x543328;
    for(const [a,b] of [[-89,3.5],[24.5,89]]){
      const x=(a+b)/2,w=b-a,n=Math.round(w/(k.detail?4.8:14));
      box(white,x,2.4,0,w,4.8,16.6);box(grey,x,.6,0,w+.12,1.2,16.8);
      pitched(k,x,0,w+.6,18.8,4.8,4.2,roof);
      for(const z of [-5,5])for(let i=0,m=Math.round(w/22);i<m;i++){
        const u=a+(i+.5)*w/m,q=y=>9.55-Math.abs(y)*.447;
        facet(k,0xe3e6e2,[[u-6,q(z-1.5),z-1.5],[u+6,q(z-1.5),z-1.5],[u+6,q(z+1.5),z+1.5],[u-6,q(z+1.5),z+1.5]]);
      }
      for(const s of [-1,1]){
        const f=wall(x,s*8.3,s>0?0:pi,w);
        row(k,f,n,1.1,1.7,2.8,{color:glass,trim:brick,geo:round});
        if(k.detail)k.frame(f.x,f.z,f.yaw)(0x7d8a3a,0,4,.1,w,.3,.16);
      }
    }
    // Glazed awning along the front.
    for(const [x,w] of [[-28.5,65],[56,64]]){
      box(0xdfe5e6,x,4.5,10,w,.16,3.6);
      if(k.detail)for(let i=0;i<=w/6;i++)box(steel,x-w/2+i*6+1,2.2,11.5,.2,4.4,.2);
    }
    // Central hall.
    const t=turned(k,14,0),b=t.box;
    b(cream,0,7,0,21,14,20.6);b(grey,0,.6,0,21.2,1.2,20.8);b(brick,0,12.6,0,21.16,.5,20.76);
    hipped(t,0,0,21,20.6,14.1,4.4,roof,{over:1.5,cut:.66,eave:0xe9e3d2});
    around(t,4,q=>{
      row(q,wall(0,10.4,0,18),3,8.2,1.9,3.6,{color:0x5b7c78,trim:0xb9a86a,geo:round,step:6});
      if(k.detail)for(let i=0;i<17;i++){q.box(0xe9e3d2,(i-8)*1.32,13.7,11.1,.32,.5,1.6);q.box(0x39423f,(i-8)*1.2,12.6,10.6,.7,.42,.12);}
    });
    const lamp=ngon(0,0,4.4);
    plain(t,lamp,17.6,20.4,cream);
    around(t,8,q=>q.box(0x5a4a3c,0,19.2,4.1,2.4,1.2,.12));
    t.shape(octagon,0xffffff,0,20.5,0,9.6,.3,9.6);t.shape(half,0xe8ebea,0,20.6,0,9,3.4,9);t.shape(spike,steel,0,22.8,0,.4,1.4,.4);
    // Arcaded porch with a balustrade.
    b(cream,0,5.8,13.6,18.4,1.6,6.2);b(0xc9c1ad,0,.15,13.6,18.4,.3,6.2);b(white,0,2.6,10.5,18,5,.3);
    for(let i=0;i<5;i++){
      const u=(i-2)*4.25;
      b(cream,u,2.6,16.2,1.1,5.2,1);b(brick,u,.4,16.2,1.3,.8,1.2);b(brick,u,3.4,16.2,1.24,.35,1.14);
      if(i<4)for(const [p,q] of [[-1,-.55],[1,.55]])t.beam(brick,[u+2.12+p*1.5,3.6,16.6],[u+2.12+q*1.5,4.7,16.6],.16);
      if(i<4)t.beam(brick,[u+1.3,4.7,16.6],[u+2.95,4.7,16.6],.16);
      if(i<4)row(t,wall(u+2.12,10.7,0,4),1,.3,1.8,3.8,{color:0x6d4630,trim:brick,geo:round});
    }
    for(const s of [-1,1])b(cream,s*8.6,2.6,11.6,1,5.2,1);
    b(0xe9e3d2,0,7.6,16.4,18.4,.24,.4);for(let i=0;i<(k.detail?31:9);i++)b(0xe9e3d2,(i/(k.detail?30:8)-.5)*18,7.1,16.4,.22,.9,.22);
    for(const u of [-8.9,0,8.9])b(0x3c3f41,u,7.6,16.3,1.7,2,.7);
    sign(t,wall(0,16.75,0,18),'Semarang Tawang Bank Jateng',5.95,1.05,'#27429b',.08);
    // Platforms, two tracks between them and the long roofs over both.
    box(0x9b9d9a,14,.35,-13,134,.7,7);box(0x9b9d9a,14,.35,-32.4,134,.7,8);box(0xe4b63c,14,.72,-16.2,134,.05,.24);box(0xe4b63c,14,.72,-28.7,134,.05,.24);
    box(0x7d766c,14,.08,-22.5,134,.16,11.4);
    for(const v of [-19.6,-25.3])for(const s of [-.53,.53])box(steel,14,.25,v+s,134,.18,.12);
    for(const [v,d,y,color] of [[-14.6,11.4,6.6,old],[-26,11.4,6.6,old],[-34.4,5.6,6.4,old],[-43.6,7.6,6.4,0xb4bbbd]])pitched(k,v<-40?-8:14,v,v<-40?86:136,d,y,1.3,color);
    box(0xeef0ee,14,8.15,-20.3,110,.2,.9);
    box(0x9b9d9a,-8,.35,-43.6,86,.7,4.2);
    for(let i=0;i<=(k.detail?14:7);i++)for(const v of [-15,-30,-35.6,-43.6]){
      const x=v<-40?-49+i*82/(k.detail?14:7):-51+i*130/(k.detail?14:7);
      box(steel,x,3.3,v,.26,6.6,.26);if(k.detail)for(const s of [-1,1])k.beam(steel,[x,5.2,v],[x,6.6,v+s*1.5],.07);
    }
  }

  // Chinese roof: a sagging slope from eaves (w,d) to (w1,d1) with raised corners,
  // a red eaves board and pale hips that end in horns.
  function sweep(k,w,d,w1,d1,y,rise,lift=1.2){
    const n=k.detail?8:4,rows=k.detail?3:1,maroon=0x6b2430,trim=0xc6c0b2;
    const at=(r,t,s)=>{
      const e=s*s*(3-2*s)*.35+s*.65,long=r%2?d:w,deep=r%2?w:d,l1=r%2?d1:w1,p1=r%2?w1:d1,u=t*(long+(l1-long)*e)/2,v=(deep+(p1-deep)*e)/2,a=r*pi/2;
      const up=lift*Math.abs(t)**5*(1-s)**2,out=1+.05*Math.abs(t)**5*(1-s);
      return [(u*Math.cos(a)+v*Math.sin(a))*out,y+rise*s**1.35+up,(v*Math.cos(a)-u*Math.sin(a))*out];
    };
    for(let r=0;r<4;r++){
      const a=r*pi/2,o=[Math.sin(a),0,Math.cos(a)],low=p=>[p[0],p[1]-.55,p[2]];
      for(let i=0;i<n;i++){
        const t=2*i/n-1,g=t+2/n;
        for(let j=0;j<rows;j++)facet(k,maroon,[at(r,t,j/rows),at(r,g,j/rows),at(r,g,(j+1)/rows),at(r,t,(j+1)/rows)]);
        const p=at(r,t,0),q=at(r,g,0);
        facet(k,red,[p,q,low(q),low(p)],o);
        if(k.detail)facet(k,0x9c2027,[low(p),low(q),[q[0]*.72,q[1]-.3,q[2]*.72],[p[0]*.72,p[1]-.3,p[2]*.72]],[0,-1,0]);
      }
      for(let j=0;j<rows;j++)k.beam(trim,at(r,1,j/rows).map((v,i)=>v+(i===1?.12:0)),at(r,1,(j+1)/rows).map((v,i)=>v+(i===1?.12:0)),.2);
      const tip=at(r,1,0);k.beam(trim,tip,[tip[0]*1.05,tip[1]+lift*.9,tip[2]*1.05],.16);
    }
    if(d1<.2||w1<.2)k.box(trim,0,y+rise+.25,0,Math.max(w1,.4),.7,Math.max(d1,.4));
    for(const s of d1<.2?[-1,1]:[])k.beam(trim,[s*w1/2,y+rise+.3,0],[s*(w1/2+.5),y+rise+1.7,0],.2);
  }

  // Hall on a white terrace: red columns, a closed core and roofs that shrink upwards.
  function hall(k,x,z,yaw,w,d,tiers,{base=1.2,tall=5}={}){
    k=turned(k,x,z,yaw);
    const {box}=k;
    box(0xe6e2d6,0,base/2,0,w,base,d);
    box(0x8d2026,0,base+tall/2,0,w*.62,tall+1,d*.62);
    row(k,wall(0,d*.31,0,w*.62),3,base+.2,w*.13,tall*.75,{color:black,trim:0xb99a4a});
    const m=k.detail?Math.round(w/4.4):3;
    for(let i=0;i<=m;i++)for(const s of [-1,1]){
      k.shape(post,red,(i/m-.5)*(w-2),base+tall/2,s*(d/2-1),.6,tall,.6);
      if(i&&i<m)k.shape(post,red,s*(w/2-1),base+tall/2,(i/m-.5)*(d-2),.6,tall,.6);
      if(k.detail&&i<m)for(const h of [.35,.95])box(0xffffff,((i+.5)/m-.5)*(w-.6),base+h,s*(d/2-.2),(w-.6)/m-.3,.16,.16);
    }
    if(k.detail)for(let i=0;i<m;i++){
      const u=((i+.5)/m-.5)*(w-2);
      k.shape(leaf,0xb61e16,u,base+tall-.95,d/2,1.08,1.42,1.08);
      box(0xd9a63e,u,base+tall-1.78,d/2,.14,.42,.14);
    }
    let y=base+tall;
    for(const [a,b,c,e,rise,neck,lift] of tiers){
      sweep(k,a,b,c,e,y,rise,lift);y+=rise;
      if(neck){box(0x9c2329,0,y+neck/2-.3,0,c-.8,neck+.6,e-.8);if(k.detail)box(0xd9b25a,0,y+neck-.5,0,c-.6,.22,e-.6);y+=neck;}
    }
  }

  // Gate with a round-headed passage, seen the same from the street and the court.
  function gate(k,x,z,yaw,w,side,d,h){
    k=turned(k,x,z,yaw);
    const {box}=k,wallRed=0xb92a30;
    box(wallRed,0,h/2-.4,0,w,h-.8,d);
    for(const s of [-1,1]){box(wallRed,s*(w/2+side/2),h*.3,0,side,h*.6,d*.7);const q=turned(k,s*(w/2+side/2-.4),0);sweep(q,side+2.6,d*.7+2.4,side*.5,.1,h*.6,2,1.1);}
    for(const r of [0,pi]){
      const q=turned(k,0,0,r),f=wall(0,d/2,0,w);
      row(q,f,1,.1,w*.52,h*.72,{color:0x2f1a18,trim:0x3f6157,geo:round});
      if(k.detail){for(let i=0;i<7;i++)q.box(0xd9b25a,(i-3)*w*.13,h-.7,d/2+.1,w*.07,.7,.16);for(const s of [-1,1])q.shape(leaf,red,s*w*.42,h-1.6,d/2+.9,.9,1,.9);}
    }
    sweep(k,w+5,d+4,w*.68,d*.5,h,2.1,2);sweep(k,w*.7,d*.52,w*.66,.1,h+2.1,1.8,.4);
  }

  function samPoo(k){
    k=turned(k,-36,-28);
    const {box,shape}=k,pave=0xcfcabd,bronze=0x4f463c;
    mass(k,vec([[-19,-17.8],[19,-17.8],[25.8,8],[34,28],[15.8,36.5],[-6.4,36.5],[-18.8,22]]),0,1.1,{style:'plain',wall:0xe9e6dc,roof:pave,parapet:0});
    shape(new THREE.CylinderGeometry(.5,.5,1,32),0xd8b596,4.4,.3,46.4,20.4,.6,20.4);
    // Great hall, three roofs high.
    hall(k,0,0,0,37,34.4,[[39,36.6,27,24,3.4,1.8,1.5],[31,28,18,15,3.4,1.9,1.5],[22.5,19.5,9,.1,6.6,0,1.6]],{base:2,tall:5.4});
    if(k.detail)for(let i=0;i<9;i++){box(0xffffff,(i-4)*4.2,1.7,18,.35,1.2,.35);box(0xffffff,(i-4)*4.2,2.1,18,4,.16,.16);}
    steps(k,wall(0,17.2,0,8),9,5,2,0,.5);
    hall(k,53.5,-18.5,.506,22,18,[[23.4,19.2,14,10,3,1.6,1.3],[17,13,10,.1,4.4,0,1.2]]);
    hall(k,41.7,8.3,.506,12,9.4,[[13,10.6,8,5.6,2,1.1,1],[10,7.6,5.6,.1,2.8,0,1]],{tall:3.8});
    hall(k,119.4,24,-1.006,20,11.6,[[22,13.2,12,.1,4,0,1.1]],{tall:4});
    gate(k,78.8,70.8,.4447,18,6,13,10);
    gate(k,-8.4,66,-1.253,11,3.8,9,7.6);
    // Zheng He in bronze on a dark plinth, facing the great court.
    const t=turned(k,4.9,51.5,pi);
    shape(post,0x2f2f31,4.9,1.6,51.5,4.6,2.2,4.6);t.box(0x2f2f31,0,3.7,0,2.8,2.4,2.8);
    t.shape(lathe([[.5,0],[.42,.3],[.36,.6],[.44,.8],[.3,.93],[.16,1]],10),bronze,0,4.9,0,3.2,6,2.4);
    for(const s of [-1,1])t.beam(bronze,[s*1.3,9.9,0],[s*.7,7.8,1.2],.36);
    t.shape(leaf,bronze,0,11.6,0,1.3,1.6,1.4);t.box(bronze,0,12.4,-.1,1.3,.8,1.1);
    for(let i=0;i<8;i++)shape(leaf,i%2?0x55772f:0x6b8a35,44+i*5,2.4,30-i*3.3,2.7,3.8,2.7);
  }

  // Great Mosque of Central Java: a tiled pyramid with a dome and four minarets,
  // six folded giant umbrellas, the arcade Al Qanathir and the 99 m tower.
  function majt(k){
    k=turned(k,0,-72);
    const {box,shape}=k,roof=0xa04f3c,pearl=0xf0f1ec,teal=0x3f8d86,purple=0x7a6a9c,gold=0xc79a3c,brown=0x8a5a41,cream=0xe9e1cc;
    // The deck stays open over the drive that crosses below it.
    const deck=(y,path)=>mass(k,vec(path),y,2.6,{style:'plain',wall:0xb9b3a4,roof:0xaeb0ab,parapet:0});
    deck(0,[[-30.5,26],[44.5,26],[44.5,95],[-30.5,95]]);deck(2.1,[[-30.5,95],[44.5,95],[44.5,104.5],[-31.8,104.5],[-30.5,100]]);
    deck(0,[[-31.8,104.5],[44.5,104.5],[44.5,112],[37,132],[25,144],[14,147],[-4,147],[-15,144],[-27,132],[-33.5,112]]);
    if(k.detail)for(let i=0;i<8;i++)box(0x6d7274,7,2.66,30+i*10,74,.08,.5);
    steps(k,wall(4.5,147,0,20),18,8,2.6,0,1.4);
    box(cream,0,5.4,0,45,10.8,45);box(0xb9b3a4,0,1.4,0,50,2.8,50);
    around(k,4,q=>{row(q,wall(0,22.5,0,44),k.detail?11:5,2.9,2.7,5.2,{color:0x4a443c,trim:0xffffff,geo:round});for(let i=0;i<=(k.detail?11:4);i++)q.box(cream,(i/(k.detail?11:4)-.5)*47,6,23.7,.7,6.6,.7);});
    hipped(k,0,0,50,50,9.2,9.6,roof,{over:.6,cut:.53});
    steps(k,wall(0,24.8,0,20),16,6,2.6,2.8,.5);
    // Terrace of the dome.
    box(pearl,0,19.4,0,25,2.4,25);
    around(k,4,q=>{for(let i=0;i<(k.detail?17:6);i++)q.shape(spike,pearl,(i/(k.detail?16:5)-.5)*24.4,20.6,12.4,1.3,1.4,.6);});
    shape(octagon,brown,0,21.4,0,18.4,2,18.4);shape(octagon,0x5d4a3c,0,23.2,0,15.6,1.8,15.6);
    shape(lathe([[.44,0],[.49,.18],[.5,.36],[.46,.58],[.34,.8],[.16,.95],[0,1]],k.detail?26:12),pearl,0,24,0,15.4,13,15.4);
    shape(spike,gold,0,38,0,.5,2.6,.5);
    // Minarets of 62 m.
    for(const x of [-10,10])for(const z of [-10,10]){
      const q=turned(k,x,z);
      q.box(brown,0,24.6,0,3.4,8.4,3.4);q.shape(octagon,brown,0,30.6,0,3,4,3);
      for(const [y,h,w,c] of !k.detail?[[28.4,9.5,3.4,pearl],[36.4,.9,4.4,pearl],[37.3,2.6,2.8,brown]]:[[28.4,.8,4.2,pearl],[32.6,1.2,4.6,pearl],[33.8,2.6,3.4,pearl],[36.4,.9,4.4,pearl],[37.3,2,2.8,brown],[39.3,.6,3.4,pearl]])q.shape(octagon,c,0,y+h/2,0,w,h,w);
      q.shape(new THREE.CylinderGeometry(.42,.5,1,10),pearl,0,47.6,0,2.4,16,2.4);
      if(k.detail)for(const y of [43,47,51])q.shape(post,0xc9cfcc,0,y,0,2.5,.25,2.5);
      q.shape(post,pearl,0,55.7,0,2.7,.5,2.7);q.shape(cone,0xd8dcda,0,58.6,0,1.9,5.6,1.9);q.shape(spike,gold,0,61.6,0,.3,1.2,.3);
    }
    // Library and convention hall along the court.
    for(const [x,z,w] of [[-45.2,32,26],[58.4,33.7,24.6]]){
      const q=turned(k,x,z,-pi/2);
      q.box(cream,0,4.8,0,94,9.6,w-5);q.box(0xb9b3a4,0,.6,0,97,1.2,w);
      hipped(q,0,0,96,w-.4,9.2,8.6,roof,{over:.4});
      for(const r of [0,pi])row(turned(q,0,0,r),wall(0,(w-5)/2,0,92),k.detail?22:6,1.4,2.3,5.4,{color:glass,trim:0xffffff,geo:round});
      if(k.detail)for(const s of [-1,1])for(let i=0;i<=22;i++)q.box(cream,(i/22-.5)*94,5.2,s*(w/2-.9),.6,8,.6);
    }
    // Umbrellas, folded as they usually are.
    const fold=lathe(k.detail?[[.12,0],[.3,.06],[.5,.16],[.47,.55],[.36,.82],[.2,.97],[0,1]]:[[.12,0],[.5,.16],[.36,.82],[0,1]],8).rotateY(pi/8);
    for(const u of [-11.8,12.4])for(const v of [40.3,65,88.8]){
      const q=turned(k,u,v);
      q.box(0xa9aba6,0,3.5,0,4.6,1.8,4.6);q.shape(octagon,pearl,0,5.4,0,1.9,2.6,1.9);q.shape(octagon,gold,0,6.9,0,2.6,.5,2.6);q.box(0x3d6e66,0,7.6,0,1.6,1.2,1.6);
      q.shape(fold,pearl,0,8,0,4.3,14,4.3);if(k.detail)q.shape(half,black,0,21.6,0,1.1,1.1,1.1);
      if(k.detail)for(const [y,r] of [[10.7,2.2],[14,2.1],[17,1.92],[19.4,1.55]])q.shape(octagon,teal,0,y,0,r*2,.22,r*2);
      if(k.detail)around(q,8,(e,i)=>{for(const y of [11.6,12.5])for(const s of [-1,1])e.beam(teal,[s*.75,y,2],[0,y+.6,2],.08);e.beam(i%2?0x9aa5a2:teal,[0,10.2,2],[0,15.7,1.88],.05);});
    }
    // Al Qanathir: horseshoe arches on purple columns, in a U towards the street.
    const bay=5.1,arch=vec([[-bay/2,5.2],[-bay/2,-.4],[-1.15,-.4],[-1.05,.3],...Array.from({length:9},(_,i)=>{const a=(200-i*27.5)*pi/180;return [1.75*Math.cos(a),1.35+1.75*Math.sin(a)];}),[1.05,.3],[1.15,-.4],[bay/2,-.4],[bay/2,5.2]]);
    const panel=new THREE.ExtrudeGeometry(new THREE.Shape(arch),{depth:.8,bevelEnabled:false}).translate(0,0,-.4),R=32.5,spots=[];
    for(let i=0;i<20;i++){const a=(i-9.5)*pi/20;spots.push([5.2+Math.sin(a)*R,111+Math.cos(a)*R,a]);}
    for(const s of [-1,1])for(let i=0;i<2;i++)spots.push([5.2+s*R,111-(i+.5)*bay,s*pi/2]);
    for(const [x,z,a] of spots){
      const q=turned(k,x,z,a);
      if(k.detail)q.shape(panel,cream,0,7.8,0,1.005,1,1);
      q.box(purple,0,13.05,0,bay+.16,.35,1.2);if(k.detail){q.box(0xb9bbb8,0,12,0,bay+.1,1.3,1);q.box(purple,0,11.2,0,bay+.12,.22,1.1);}
      if(k.detail)for(let i=0;i<4;i++)q.box(0x8a8d90,(i-1.5)*1.25,12,.52,.75,.7,.06);
      if(!k.detail){q.box(purple,-bay/2,7.6,0,.9,10,.9);continue;}
      q.shape(post,purple,-bay/2,4.6,0,.7,4,.7);q.shape(cone,gold,-bay/2,6.9,0,1.5,-1.3,1.5);q.box(cream,-bay/2,2.9,0,1.2,.6,1.2);
    }
    shape(octagon,0x5a5a55,5,3.1,118,9.6,1,9.6);shape(octagon,0x47645f,5,3.65,118,8.2,.12,8.2);shape(octagon,0x5a5a55,5,4.2,118,3.6,1.2,3.6);
    // Menara Al Husna.
    const q=turned(k,-56.7,201.7),grey=0xa9a8a2;
    q.shape(octagon,0xb9b3a4,0,.6,0,18,1.2,18);q.box(0x9a5b40,0,4,0,12.6,6,12.6);q.box(cream,0,7.3,0,13.6,.7,13.6);q.box(cream,0,9.6,0,10.4,4,10.4);q.box(0x9a5b40,0,12,0,11,.8,11);
    around(q,4,e=>{row(e,wall(0,6.3,0,12),3,1.4,2.2,4.4,{color:dark,trim:cream,geo:round});row(e,wall(0,5.2,0,9),2,8,1.6,2.8,{color:dark,trim:cream,geo:round});});
    plain(q,ngon(0,0,4.3),12,77,grey);
    around(q,4,e=>{for(let i=0;i<9;i+=k.detail?1:2){e.box(0x5b5c5a,0,18+i*6.7,4,.8,1.8,.12);if(k.detail)e.box(0x8b8a85,0,14.6+i*6.7,4,2.6,.25,.16);}});
    q.shape(new THREE.CylinderGeometry(.5,.3,1,16),grey,0,79,0,16,4.4,16);q.shape(octagon,0xc9c8c1,0,81.6,0,17,.9,17);
    q.shape(octagon,glass,0,83.6,0,14.6,3.2,14.6);around(q,8,e=>e.box(grey,0,83.6,6.9,.7,3.2,.4));
    q.shape(octagon,0x5b5c5a,0,85.7,0,20,.9,20);q.shape(cone,0x6f706d,0,88.2,0,16,4.2,16);q.shape(octagon,grey,0,90.4,0,3.6,1.8,3.6);q.shape(cone,grey,0,95.2,0,1.8,7.8,1.8);
  }

  // Passenger terminal of Tanjung Emas, a converted warehouse. Only its roof is
  // documented here (satellite), the fronts are plain estimates.
  function tanjung(k,p){
    const {box}=k,greenRoof=0x346f5e,wallC=0xe6e3d8,wood=0x4a3930;
    const f=(u0,u1,v0,v1,y0,y1,c)=>facet(k,c,[[u0,y0,v0],[u1,y0,v0],[u1,y1,v1],[u0,y1,v1]]);
    plain(k,vec([[-51.5,-20],[51.5,-20],[51,8],[-51,8]]),0,6.5,wallC,greenRoof);
    // Two slopes with the open step that runs along the whole roof.
    f(-52,52,8.6,-8,6.8,10.4,greenRoof);f(-52,52,-21,-7.4,6.8,9.6,greenRoof);
    for(const s of [-1,1])facet(k,wallC,[[s*51.5,6.4,8],[s*51.5,10.2,-8],[s*51.5,9.4,-8],[s*51.5,6.4,-20.3]],[s,0,0]);
    facet(k,dark,[[-52,9.6,-7.4],[52,9.6,-7.4],[52,10.4,-8],[-52,10.4,-8]],[0,0,-1]);
    f(26,52,-2,-8,9.16,10.46,0xbfc6c4);f(-4,26,1,-8,8.5,10.46,0xc7cfcd);f(2,28,-20.6,-7.8,6.96,9.62,0xc7cfcd);f(27,52.2,-21.3,-17.6,6.85,7.6,0x7a3433);
    // White entrance range on the land side.
    box(wallC,0,3.2,11.6,102,6.4,8);box(0xf5f5f1,3,6.9,12.6,57,1,8.6);box(0xf5f5f1,-39,5.4,18.8,24,.6,3.4);
    for(let i=0;i<(k.detail?13:7);i++)box(wood,(i/(k.detail?12:6)-.5)*54+3,3.2,16,1,6.4,.6);
    row(k,wall(3,15.6,0,54),k.detail?12:6,.4,3.4,5.2,{color:glass});row(k,wall(-37,15.6,0,26),5,1,3,3.4,{color:glass});row(k,wall(40,15.6,0,20),4,1,3,3.4,{color:glass});
    for(const s of [-1,1])for(let i=0;i<3;i++)box(steel,s>0?33+i*4.4:-33-i*4.4,2.6,19.8,.25,5.2,.25);
    box(0xf5f5f1,37.4,5.3,18.6,11,.4,5.6);
    row(k,wall(0,-20,pi,100),k.detail?16:7,.8,3.4,4,{color:glass,trim:0xffffff});
    sign(k,wall(3,16.9,0,50),'TERMINAL PENUMPANG TANJUNG EMAS',6.95,.95,'#1c4f8c',.08);
  }

  // Ahmad Yani: white frames around green glass, standing in ponds.
  function airport(k){
    const {box}=k,pure=0xf6f8f7,aqua=0x3f7f7a,sage=0x9dbfae,grey=0xc3c1b7,lawn=0x6f9a4a;
    const water=(x,z,w,d)=>k.m.shape(new THREE.BoxGeometry(),0x2f6b66,x,.24,z,w,.12,d,0,true);
    for(const s of [-1,1])water(s*78,24,38,42);
    water(0,56,112,10);
    // Main block: apron range, three roofs running to the land side, gardens between.
    box(aqua,0,5.6,.5,115,11.2,92);box(grey,0,11.4,.5,117,.6,94);
    for(const [x,w,h] of [[-20.5,28,1],[29,23,1]]){box(lawn,x,11.8,28,w,.3,33);box(lawn,x,11.8,-8,w-6,.3,14);}
    box(pure,0,14.6,-32,118,6,24);box(pure,0,19,-33,120,2.2,28);
    for(const [x,l,z] of [[-39,42,-1],[2.5,62,8],[46,42,-1]]){box(aqua,x,13.6,z,17,4.4,l-2);box(pure,x,16.4,z,19,1.2,l);}
    box(pure,3,15.6,2,84,.9,7);
    // Apron front: a deep frame with two ribbons of glass and patterned screens.
    for(const [x,w,y,h] of [[0,76,3.4,16],[-48.5,21,3.4,12.4],[48.5,21,3.4,12.4]]){
      const z=-45.6;
      box(aqua,x,y+h/2,z,w-2,h,.6);
      for(const s of [-1,1])box(pure,x+s*(w/2-.9),y+h/2,z-.8,1.8,h,2.6);
      box(pure,x,y+h,z-.8,w,1.8,2.6);box(pure,x,y,z-.8,w,.9,2.6);box(sage,x,y+h*.42,z-.5,w-3,2,.5);
      for(let i=1;i<w/(k.detail?3:9);i++)box(0xdfe7e4,x-w/2+i*(k.detail?3:9),y+h/2,z-.45,.18,h,.2);
    }
    if(k.detail)for(const x of [-48.5,48.5,3])for(let i=0;i<9;i++)for(let j=0;j<4;j++)if((i*3+j*5)%7>2)box(pure,x+(i-4)*1.5,8+j*1.5,-47.8,1.25,1.25,.3);
    // Boarding bridges.
    for(const [a,b] of [[-44,-21],[1,-25],[46,-20]].map(([a,s])=>[[a,-61.5],[a+s,-73.5]])){
      box(pure,a[0],4.6,-54.5,5,3.4,15);box(pure,a[0],4.7,a[1],7,4,6);box(steel,a[0],1.4,a[1],3,2.8,3);
      k.beam(0xdfe3e2,[a[0],4.8,a[1]],[b[0],4.4,b[1]],1.7);k.shape(post,pure,b[0],4.3,b[1],5,3.6,5);box(steel,b[0]*.8+a[0]*.2,1.3,b[1]*.8+a[1]*.2,1,2.6,1);
    }
    // Pavilions with folded white roofs and tall translucent screens.
    for(const s of [-1,1]){
      const q=turned(k,s*130,24.5),b=q.box,e=s*31;
      b(aqua,0,5,0,58,10,45);b(pure,0,1.2,0,59,1.4,46);
      if(k.detail)for(let i=0;i<=14;i++)for(const z of [-22.7,22.7])b(0xdfe7e4,(i/14-.5)*58,5.6,z,.2,8.6,.2);
      b(pure,0,10.6,0,62,1.6,48);
      const c=[s*-6,14,2];
      for(const [m,n,o] of [[[-31,-24],[31,-24]],[[31,-24],[31,24]],[[31,24],[-31,24]],[[-31,24],[-31,-24]]])facet(q,0xf1f4f3,[[m[0],11.45,m[1]],[n[0],11.45,n[1]],c]);
      b(0xe9efef,s*-29.6,9.6,8,1.2,15,33);b(0xffffff,s*-29.6,17.2,8,1.5,.5,33.4);
      // Curved glass walk to the main block, over the pond, with a joglo beside it.
      for(let i=0;i<6;i++){
        const p=t=>[s*(97-t*37),6+3*(1-t)**2,30-24*Math.sin(t*pi/2)],[x,y,z]=p(i/6),[u,h,v]=p((i+1)/6),yaw=Math.atan2(z-v,u-x),f=k.frame((x+u)/2,(z+v)/2,yaw),l=Math.hypot(u-x,v-z)+.8;
        f(0x6fa39c,0,(y+h)/2-1.6,0,l,3.2,8);f(pure,0,(y+h)/2+.4,0,l,.9,9);f(pure,0,(y+h)/2-3.7,0,l,1,9);f(steel,0,.9,0,.8,2.4,.8);
      }
      box(0x8d877b,s*71,.5,30.5,11,.7,11);
      for(const x of [-1,1])for(const z of [-1,1])box(0x6a4630,s*71+x*3.6,2.4,30.5+z*3.6,.4,3.4,.4);
      hipped(k,s*71,30.5,10,10,4,1.6,0xa8452f,{over:.6,cut:.5});hipped(k,s*71,30.5,5,5,5.6,2.6,0xa8452f,{over:.3});
    }
    // Land front and its two bridges to the kerb.
    box(pure,0,11,47.6,118,3,2);
    row(k,wall(0,47.2,0,112),k.detail?28:9,.8,k.detail?3.4:10,8,{color:0x4a857f});
    for(const x of [15.5,-17]){box(0x6fa39c,x,3.4,55.6,9,4.4,12);box(pure,x,6,55.6,11,.6,13);}
    sign(k,wall(0,48.6,0,60),'AHMAD YANI',11,2.2,'#1f5fa8',.08);
  }

  return [
    {group,id:'lawangSewu',name:'Lawang Sewu',alias:['Gedung NIS','Museum Lawang Sewu'],kind:'culture',h:36.5,parts:['lawangB','lawangC','lawangD','lawangE','lawangF'],pad:6,
    // The courtyard, where the map has the centre of one box around both wings.
    keep:(u,v)=>Math.abs(u+2)<14&&Math.abs(v+13)<13,draw:site(lawang),view:{zoom:135,bearing:-72,pitch:27}},
    {group,id:'tuguMuda',name:'Tugu Muda',alias:['Monumen Tugu Muda'],kind:'landmark',h:15.5,pad:14,
    // The trees stand around the pond, not between it and the monument.
    keep:(u,v)=>Math.hypot(u-6,v+6)<34,draw:tugu,view:{zoom:36,bearing:-140,pitch:22}},
    {group,id:'blenduk',name:'Gereja Blenduk',alias:['GPIB Immanuel Semarang'],kind:'culture',h:27.5,pad:6,draw:site(blenduk),view:{zoom:52,bearing:20,pitch:17}},
    {group,id:'tawang',name:'Stasiun Semarang Tawang',kind:'transit',h:24,parts:['tawangPeron'],pad:8,draw:site(tawang),view:{zoom:86,bearing:47,pitch:17}},
    {group,id:'samPooKong',name:'Sam Poo Kong',alias:['Klenteng Gedung Batu','Kelenteng Sam Poo Kong'],kind:'culture',h:27,parts:['spkSide','spkMid','spkGate','spkHall','spkSouth'],pad:6,draw:site(samPoo),view:{zoom:118,bearing:78,pitch:25}},
    {group,id:'majt',name:'Masjid Agung Jawa Tengah',alias:['MAJT','Menara Al Husna'],kind:'culture',h:100,parts:['majtS','majtN','majtTower'],pad:8,draw:site(majt),view:{zoom:185,bearing:92,pitch:27}},
    {group,id:'tanjungEmas',name:'Pelabuhan Tanjung Emas',alias:['Terminal Penumpang Tanjung Emas'],kind:'transit',h:12,pad:6,draw:site(tanjung),view:{zoom:82,bearing:145,pitch:19}},
    {group,id:'srgTerminal',name:'Bandara Ahmad Yani',alias:['Bandara Jenderal Ahmad Yani Semarang','Bandara Semarang'],kind:'transit',h:22,parts:['srgBridges','srgMoat'],pad:8,draw:site(airport),view:{zoom:235,bearing:-20,pitch:30}}
  ];
}
