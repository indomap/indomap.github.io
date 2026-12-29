import { sign } from '../../../src/models/bsd-landmarks.js';
import { embankment, facet, hipped, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    tuguDam:[525790.73,205454.48,1.4625,414,234,60,[[-203,-110,-180,-67,-174,11,-145,29,-146,84,-131,101,36,115,175,92,207,-110]]]
  };
}

export function rows({ group, range, cream, white, grey, gold, blue, disc }){
  function dam(k){
    const {box,shape}=k;
    // The west face meets the reservoir. The other side falls 80 m to the river.
    embankment({...k,ground:(u,v)=>k.ground(u,v-6),m:Object.create(k.m,{vertex:{value:(x,y,z,...r)=>k.m.vertex(x,y,z-6,...r)}})},
      {from:-300,to:312,top:49,width:10,up:{run:2.2,colors:[0x8d918c,0x969a94]},down:{run:1.8,colors:[0x769044,0x81994c,0x6d8640]}});
    box(grey,0,49.15,-6,286,.3,10);
    for(const z of [-11,-1]){
      box(white,0,50,z,285,.25,.25);
      for(let i=-14;i<=14;i++)box(white,i*10,49.7,z,.3,1.1,.3);
    }
    box(0x344d74,0,37,30,137,12,1);
    sign(k,wall(0,41.5,0,135),'BENDUNGAN TUGU',37,8.25,'#ffffff',-10.8);
    // The water between the mapped shore and the dam.
    facet(k,0x1d4353,[[-250,44.5,-190],[250,44.5,-190],[250,44.5,-14],[-250,44.5,-14]]);
    shape(disc,cream,-89,26,-116,15,52,15);
    box(white,-89,55,-116,17,7,17);
    hipped(k,-89,-116,17,17,58.5,4.8,0x254f87);
    box(grey,-89,50,-61,5,1,105);
    for(const x of [-91,-87])box(gold,x,51,-61,.22,.35,105);
    for(const z of [-92,-67,-42])box(white,-89,33,z,3,33,4);
    // Concrete spillway and outlet.
    for(const x of [148,159,170,181]){
      range(9,i=>{const v=-23+i*22,w=v+22,y=q=>Math.min(46,Math.max(k.ground(159,q)+2,49-(q+1)/1.8)+3);k.beam(cream,[x,y(v),v],[x,y(w),w],2);
        if(x<181)facet(k,0x80b4bd,[[x,y(v)-1,v],[x+11,y(v)-1,v],[x+11,y(w)-1,w],[x,y(w)-1,w]]);});
    }
    box(white,164.5,46,-22,38,3,8);
    for(const x of [153,164,175])box(blue,x,49,-22,5,4,4);
  }

  return [
    {group,id:'tuguDam',base:204,name:'Bendungan Tugu',kind:'landmark',h:64,pad:110,draw:dam,view:{zoom:327,bearing:111,pitch:27,scaled:false}}
  ];
}
