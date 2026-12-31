import { mass, vec } from '../../../src/models/state-companies/kit.js';
import { facet } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    whooshTegalluar:[97342.5,86511.3,0.505,470.0,52.0,26.0,[[-235.0,26.0,-235.0,-26.0,235.0,-26.0,235.0,26.0]]],
    tegalluarHall:[97400.6,86544.6,0.5038,169.8,63.4,5,[[84.6,-31.7,84.9,31.7,-84.6,31.7,-84.9,-31.7]]],
    tult:[87759.4,87078.2,-0.5854,64.1,63.8,5,[[-21.0,24.5,-12.7,29.5,-3.3,31.9,6.5,31.4,15.6,28.0,23.4,22.0,29.0,14.0,32.0,4.7,32.0,-5.0,29.2,-14.3,23.7,-22.3,15.4,-28.6,5.5,-31.9,-4.9,-31.9,-14.9,-28.6,-23.2,-22.3,-29.2,-13.6,-32.0,-3.6,-31.5,6.9,-27.7,16.5]]],
    telkomHall:[88078.8,87373.8,0.9197,91.2,64.1,5,[[-12.9,-26.4,-42.8,-14.1,-45.6,-5.8,-45.5,0.3,-41.6,10.1,-36.7,16.1,-9.6,28.8,40.0,32.0,43.6,19.8,45.6,3.4,45.6,-10.6,43.8,-22.0,39.6,-32.0,9.5,-30.8]]]
  };
}

export function rows({ pi, white, drum, platforms, canopies, hall, link, bdg, whoosh }){
  function tegalluar(k,p){platforms(k,462,0,14);canopies(k,460,20);hall(k,p,'tegalluarHall',21,{name:'STASIUN TEGALLUAR SUMMARECON',front:1,rise:6});link(k,p,'tegalluarHall');}

  // Telkom University: the round Landmark Tower and the shell of the hall.
  function tult(k,p){
    const ring=r=>vec(Array.from({length:36},(_,i)=>[r*Math.cos(i*pi/18),r*Math.sin(i*pi/18)]));
    mass(k,ring(31),0,9,{style:'band',wall:white,glass:0x33505c,roof:0xd9dad4});
    // Curved blue-green glazing wraps the tower between two white service bays.
    const n=k.detail?48:24,point=(t,y)=>[27*Math.cos(t),y,27*Math.sin(t)];
    const band=(a,b,y,h,c)=>facet(k,c,[point(a,y),point(b,y),point(b,y+h),point(a,y+h)],
      [Math.cos((a+b)/2),0,Math.sin((a+b)/2)]);
    for(let i=0;i<n;i++){
      const a=2*pi*i/n,b=2*pi*(i+1)/n;
      for(let level=0;level<18;level++){
        const y=9+level*4;
        band(a,b,y,1.3,0x205768);
        band(a,b,y+1.3,2.7,i%3?0x34838a:0x428f94);
      }
    }
    mass(k,ring(27),81,82,{style:'plain',wall:white,roof:0xced3d1,parapet:0});
    for(const s of [-1,1]){
      k.box(white,s*24,45,-4,7,74,17);
      for(let i=0;i<18;i++){
        k.box(0x442e31,s*27.55,11+i*4,-4,.18,.95,10);
        k.box(0x993d36,s*27.61,10.5+i*4,-4,.2,.24,10.4);
      }
    }
    k.shape(drum,0xf4f5f2,0,86,0,38,8,38);k.shape(drum,0x33505c,0,86,0,38.4,3,38.4);k.shape(drum,0xf4f5f2,0,92,0,16,5,16);
  }

  function telkomHall(k,p){
    mass(k,p.path,0,8,{style:'curtain',glass:0x4a6d7a,wall:white,trim:0xe6e6df,floor:4,bay:5,roof:0xe9e5d8,parapet:0});
    // The shell flares towards the glazed entrance. Curved trusses span
    // the narrowing hall and carry the pale fabric between them.
    const spans=[[-44,8,12],[-35,16,15],[-20,23,17],[0,28,18],[20,30,19],[40,32,20]];
    const count=k.detail?16:8;
    const point=(i,j,lift=0)=>{
      const [x,r,h]=spans[i],a=j*pi/count;
      return [x,8+(h-8)*Math.sin(a)+lift,r*Math.cos(a)];
    };
    for(let i=1;i<spans.length;i++)for(let j=0;j<count;j++){
      const a=point(i,j),b=point(i,j+1);
      facet(k,i%2?0xece6d7:0xd9d4c8,[point(i-1,j),a,b,point(i-1,j+1)]);
      const end=i===spans.length-1;
      k.beam(end?0x9e362e:0x857f73,a,b,end?.29:.16);
      if(!end)continue;
      facet(k,0x426778,[a,b,[40,7.9,b[2]],[40,7.9,a[2]]],[1,0,0]);
      k.beam(white,a,[40,7.9,a[2]],.13);
      if(k.detail){
        k.beam(0xa3382d,point(i,j,1.35),point(i,j+1,1.35),.18);
        k.beam(0xa3382d,a,point(i,j+1,1.35),.12);
        k.beam(0xa3382d,b,point(i,j+1,1.35),.12);
      }
    }
    k.box(white,45,5,0,6,.38,30);
    for(let i=-2;i<=2;i++)k.box(0x983c34,47,2.5,7*i,.38,5,.38);
  }

  return [[
    {id:'tult',group:bdg,name:'Telkom University Landmark Tower',kind:'campus',h:97,draw:tult,view:{zoom:170,bearing:22,pitch:20}},
    {id:'telkomHall',group:bdg,name:'Telkom University Convention Hall',kind:'campus',h:22,draw:telkomHall,view:{zoom:126,bearing:116,pitch:21}}
  ], [
    {id:'whooshTegalluar',group:whoosh,name:'Stasiun Whoosh Tegalluar Summarecon',kind:'transit',h:28,parts:['tegalluarHall'],draw:tegalluar,view:{zoom:310,bearing:55,pitch:32}}
  ]];
}
