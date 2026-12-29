import { mass, rect } from '../../../src/models/state-companies/kit.js';
import { local, sign } from '../../../src/models/bsd-landmarks.js';
import { facet, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    whooshHalim:[5462.7,7132.2,0.2349,440.0,84.0,32.0,[[-220.0,42.0,-220.0,-42.0,220.0,-42.0,220.0,42.0]]],
    halimHall:[5615.6,7171.3,0.2279,65.9,34.5,5,[[-33.0,17.2,-32.9,-17.2,32.3,-17.2,33.0,1.1,0.6,17.2]]]
  };
}

export function rows({ pi, white, steel, rail, platforms, whoosh }){
  function halim(k,p){
    platforms(k,430,0,13);
    // Concourse under the tracks and the vaulted roof in three overlapping shells.
    mass(k,rect(0,-8,240,62),0,rail-3.4,{style:'curtain',glass:0x4d7484,wall:white,trim:0xe6e9e8,floor:4.6,bay:6,roof:0xc7cbc9,parapet:0});
    for(const [x,w,d,y] of [[-140,92,70,9],[132,112,68,9],[-6,212,78,12]]){
      // An open shell: the skin outside, a pale ceiling inside.
      const n=k.detail?16:8;
      for(let i=0;i<n;i++){
        const a=i*pi/n,b=(i+1)*pi/n,q=(t,e)=>[-Math.cos(t)*(d/2+e),rail+3+(y+e)*Math.sin(t)];
        const [[z0,y0],[z1,y1]]=[q(a,0),q(b,0)];
        facet(k,0xeef1f1,[[x-w/2,y0,z0-4],[x+w/2,y0,z0-4],[x+w/2,y1,z1-4],[x-w/2,y1,z1-4]],[0,Math.sin((a+b)/2)+.01,-Math.cos((a+b)/2)]);
        const [[u0,v0],[u1,v1]]=[q(a,-.8),q(b,-.8)];
        facet(k,0xcfd5d5,[[x-w/2,v0,u0-4],[x+w/2,v0,u0-4],[x+w/2,v1,u1-4],[x-w/2,v1,u1-4]],[0,-Math.sin((a+b)/2)-.01,Math.cos((a+b)/2)]);
        for(const s of [-1,1]){k.beam(0xffffff,[x+s*w/2,y0,z0-4],[x+s*w/2,y1,z1-4],1.1);}
      }
      if(k.detail)for(let i=0;i<Math.floor(w/26);i++)for(const s of [-1,1]){const t=pi/2+s*.5;k.box(0x53707c,x+(i-(Math.floor(w/26)-1)/2)*26,rail+3.2+y*Math.sin(t),-Math.cos(t)*d/2-4,9,.6,3.6);}
      for(const s of [-1,1])for(let i=0;i<=(k.detail?8:3);i++)k.box(steel,x+(i/(k.detail?8:3)-.5)*(w-4),(rail+4)/2,s*d/2-4,1.2,rail+4,1.2);
    }
    const f=wall(-20,34,0,200);
    k.frame(f.x,f.z,f.yaw)(white,0,rail+1,1,206,2.4,1);sign(k,f,'WHOOSH  ·  STASIUN HALIM',rail+1.2,3,'#c8202c',1.8);
    k.box(0xd3d1c7,-20,.12,50,190,.24,28);
    // Covered bridge towards the LRT station.
    const [u,v]=local(p,5588,7158);k.beam(0xdfe3e2,[88,9.6,30],[u+4,9.6,v+4],5);
    mass(k,p.parts.halimHall,0,12,{style:'band',wall:0xe9ecea,glass:0x4d7484,floor:4,roof:0x6d7a80});
  }

  return [
    {id:'whooshHalim',group:whoosh,name:'Stasiun Whoosh Halim',kind:'transit',h:32,parts:['halimHall'],draw:halim,view:{zoom:310,bearing:25,pitch:30}}
  ];
}
