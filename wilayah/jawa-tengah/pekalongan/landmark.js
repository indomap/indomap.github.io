import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, row, steps, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    museumBatik:[314357.83,77097.83,-2.2109,49.4,39.3,13,[[-24.3,17.8,22.6,19.6,24.7,-19.6,-24.7,-19.6]]]
  };
}

export function rows({ group, pi, white, cream, stone, dark, red, post }){
  // Former town hall: one tiled storey around a court, a bowed bay over the door.
  function batik(k){
    const {box}=k,pebble=0x3c3b3a,roof=0x8c3d27;
    box(0xb9b4a6,0,.12,-1,46,.24,36);
    const wing=(x,z,w,d,turn,open=[1])=>{
      box(cream,x,3.4,z,w,6.8,d);
      box(pebble,x,.75,z,w+.2,1.5,d+.2);
      box(white,x,5.7,z,w+.24,.18,d+.24);
      hipped(k,x,z,w,d,6.8,Math.min(w,d)*.27,roof,{over:1});
      const long=turn?d:w,n=Math.round(long/3.4);
      for(const s of open){
        const f=turn?wall(x+s*w/2,z,s*pi/2,long):wall(x,z+s*d/2,s>0?0:pi,long);
        row(k,f,n,1.8,1.75,2.7,{color:0x4b3a2d,trim:cream});
        row(k,f,n,4.75,1.75,.55,{color:0x4b3a2d});
      }
    };
    wing(0,12.5,46,11,false,[1,-1]);
    wing(0,-14,46,10,false,[1,-1]);
    for(const s of [-1,1])wing(s*18,-.7,10,16,true,[-1,1]);
    box(0x7d9857,0,.3,-1,23,.16,13);
    // Entrance pavilion.
    box(cream,0,4.8,14.5,13.6,9.6,10);
    box(pebble,0,.75,14.5,13.8,1.5,10.2);
    hipped(k,0,12.4,14,9.6,9.7,2.6,roof,{over:.7});
    for(const s of [-1,1]){
      box(cream,s*5.9,4.9,19.7,1.8,9.8,1.2);
      box(pebble,s*5.9,.8,19.72,1.95,1.6,1.3);
      box(white,s*5.9,9.1,19.7,2.1,.3,1.5);
      k.shape(post,cream,s*5.9,9.85,19.7,1.5,1,1.3);
      if(k.detail)for(let i=0;i<4;i++)box(0xdcc48c,s*5.9,6.4+i*.55,19.75,1.9,.12,1.25);
    }
    // Bow window of five lights.
    const bow=u=>19.6+1.5*(1-(u/5)**2);
    for(let i=0;i<5;i++){
      const a=-4.6+i*1.84,b=a+1.84,m=(a+b)/2,yaw=-Math.atan2(bow(b)-bow(a),b-a),f=k.frame(m,(bow(a)+bow(b))/2,yaw);
      f(cream,0,4.35,-.6,1.95,.9,1.5);f(0x4b3a2d,0,6,-.6,1.6,2.4,1.4);f(cream,0,7.45,-.6,1.95,.6,1.5);
      f(cream,-.92,6,-.55,.2,2.4,1.5);f(cream,.92,6,-.55,.2,2.4,1.5);f(cream,0,6.4,.12,1.8,.1,.12);
    }
    box(0x8a6a3a,0,8.5,19.55,9.6,1.7,.6);
    sign(k,wall(-1.7,19.9,0,4),'MUSEUM',9.02,.42,'#ffffff',.05);
    sign(k,wall(0,19.9,0,8),'BATIK',8.25,.95,'#ffffff',.05);
    // Segmental parapet.
    const top=u=>9.7+1.25*(1-(u/6.6)**2);
    for(let i=0;i<10;i++){
      const a=-6.6+i*1.32,b=a+1.32;
      facet(k,cream,[[a,9.3,20],[b,9.3,20],[b,top(b),20],[a,top(a),20]],[0,0,1]);
      facet(k,white,[[a,top(a),20.35],[b,top(b),20.35],[b,top(b),19],[a,top(a),19]]);
      facet(k,white,[[a,top(a)-.3,20.35],[b,top(b)-.3,20.35],[b,top(b),20.35],[a,top(a),20.35]],[0,0,1]);
      facet(k,cream,[[a,9.3,19],[b,9.3,19],[b,top(b),19],[a,top(a),19]],[0,0,-1]);
    }
    box(dark,0,1.9,19.6,3,3.4,.2);
    for(const s of [-1,1])for(let i=0;i<2;i++)box(cream,s*(2.2+i*.8),2,19.7+i*.3,.5,3.7,.4);
    steps(k,wall(0,19.6,0,6),6,3,.6,0,.45);
    box(stone,0,12.8,18.5,.1,4.4,.1);
    for(let i=0;i<2;i++)box(i?red:white,.95,13.5+i*.55,18.5,1.8,.55,.05);
  }

  return [
    {group,id:'museumBatik',name:'Museum Batik Pekalongan',kind:'culture',h:15.5,pad:9,draw:batik,view:{zoom:66,bearing:-105,pitch:26}}
  ];
}
