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
    mass(k,ring(27),9,82,{style:'band',wall:0xe9eceb,glass:0x27424e,trim:0xf7f8f6,floor:3.8,bay:4,roof:0xbfc3c0,parapet:1.6});
    // Two red ribbons climb around it.
    if(k.detail)for(const c of [0,pi])for(let i=0;i<26;i++){const a=c+i*.12,y=9+i*2.8,q=(t,h)=>[27.7*Math.cos(t),h,27.7*Math.sin(t)];facet(k,0xb6252a,[q(a,y),q(a+.12,y+2.8),q(a+.12,y+7),q(a,y+4.2)],[Math.cos(a),0,Math.sin(a)]);}
    k.shape(drum,0xf4f5f2,0,86,0,38,8,38);k.shape(drum,0x33505c,0,86,0,38.4,3,38.4);k.shape(drum,0xf4f5f2,0,92,0,16,5,16);
  }

  function telkomHall(k,p){
    mass(k,p.path,0,8,{style:'curtain',glass:0x4a6d7a,wall:white,trim:0xe6e6df,floor:4,bay:5,roof:0xe9e5d8,parapet:0});
    // Ribs run from one tip and spread like a leaf.
    const r=p.path.map(v=>[v.x,v.y]),top=17,m=r.length;
    for(let i=0;i<m;i++){const [a,b]=[r[i],r[(i+1)%m]];facet(k,i%2?0xf1ecdd:0xe2dac6,[[a[0],8,a[1]],[b[0],8,b[1]],[b[0]*.5,top-2,b[1]*.5],[a[0]*.5,top-2,a[1]*.5]]);facet(k,i%2?0xe9e3d2:0xf4f0e4,[[a[0]*.5,top-2,a[1]*.5],[b[0]*.5,top-2,b[1]*.5],[0,top,0]]);k.beam(0xffffff,[a[0],8.2,a[1]],[a[0]*.5,top-1.8,a[1]*.5],.7);}
  }

  return [[
    {id:'tult',group:bdg,name:'Telkom University Landmark Tower',kind:'campus',h:97,draw:tult,view:{zoom:230,bearing:30,pitch:24}},
    {id:'telkomHall',group:bdg,name:'Telkom University Convention Hall',kind:'campus',h:19,draw:telkomHall,view:{zoom:160,bearing:30,pitch:34}}
  ], [
    {id:'whooshTegalluar',group:whoosh,name:'Stasiun Whoosh Tegalluar Summarecon',kind:'transit',h:28,parts:['tegalluarHall'],draw:tegalluar,view:{zoom:310,bearing:55,pitch:32}}
  ]];
}
