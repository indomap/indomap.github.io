import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, row, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    kutoarjoKA:[340019.3,170750.93,3.0763,229,12,13,[[-114.5,6,-82,6,-82,-.5,-68.6,-.5,-68.6,3.1,-29.9,3.1,-22,5.8,64.1,5.8,64.1,-1,114.5,-1,114.5,-6,-114.5,-6]]]
  };
}

export function rows({ group, pi, white, glass, dark, half, turned, site, tube }){
  // Kutoarjo: the entrance block under a hipped roof with its round white canopy,
  // low wings, and the old iron train shed over the first tracks.
  function kutoarjo(k){
    const {box}=k,d=k.detail,wash=0xe9eaea,slab=0x7e868d,shingle=0x776c63,marble=0xd9cdb6,metal=0xc3c7c7;
    // Low wings west and east.
    for(const [x,z,w,dp,c] of [[-72,-1.6,85,7.6,0xf1f1ee],[89,-3.4,50,4.8,0xb28a72],[-10,0,38,10,shingle],[50,0,28,10,shingle]]){
      box(wash,x,2.2,z,w,4.4,dp);box(slab,x,.5,z,w+.14,1,dp+.14);pitched(k,x,z,w+.8,dp+2,4.4,1.5,c);
      row(k,wall(x,z+dp/2,0,w),Math.round(w/(d?4.4:12)),1.3,2.3,2,{color:glass,trim:0xffffff});
    }
    // Entrance block of two storeys.
    const t=turned(k,25,1),b=t.box;
    b(wash,0,4,0,20,8,13);b(slab,0,.5,0,20.2,1,13.2);
    for(const s of [-1,1]){b(slab,s*9.5,4,6.4,1.6,8,1.2);b(slab,s*4.6,4.2,6.5,.9,8.2,.8);b(marble,s*7,4.6,6.6,3.6,5.4,.3);b(white,s*7,1,6.66,3.8,1.9,.3);}
    b(dark,0,2.2,6.6,8,4.2,.2);b(0x50646f,0,6.5,6.55,8,2.6,.2);if(d)for(let i=0;i<9;i++)b(white,-3.6+i*.9,6.5,6.8,.16,2.6,.3);
    t.shape(half,white,0,4.4,6.3,12,.02,8.4);tube(t,white,0,6.3,4.4,5.2,5.6,5.6,28);tube(t,0xb7a78c,0,6.3,4.3,4.4,5.3,5.3,28);
    sign(t,wall(-3.2,7,0,3),'KAI',5.9,1.15,'#2b4aa0',.15);sign(t,wall(1.2,7,0,8),'Kutoarjo',5.9,1.2,'#ffffff',.2);
    hipped(t,0,0,20,13,8,4.2,shingle,{over:1.7,eave:slab});b(slab,0,12.2,0,7.4,.35,.8);
    for(const s of [-1,1])row(t,wall(s*10,0,s*pi/2,12),3,5.6,2.4,1.5,{color:glass,trim:0xffffff});
    // Flat canopy along the car park.
    box(slab,-17,4.6,7.4,58,.3,3.4);for(let i=0;i<8;i++)if(i!==5)box(0x5d656c,-44+i*7.6,2.3,8.7,.25,4.6,.25);
    // First platform and the island between the tracks, clear of the rails.
    box(0xb0b2ad,0,.45,-11.3,228,.9,9.8);box(0xe3b93e,0,.93,-15.6,228,.06,.3);
    // Vaulted train shed with a raised ridge over track 1.
    const n=d?12:6,L=[-2,61.5],arc=s=>[-6.6-15.7*s,6+4.3*Math.sin(pi*s)**.8];
    for(let i=0;i<n;i++){
      const [z0,y0]=arc(i/n),[z1,y1]=arc((i+1)/n),q=[[L[0],y0,z0],[L[1],y0,z0],[L[1],y1,z1],[L[0],y1,z1]];
      facet(k,i<n*.45?0xa0978d:metal,q);facet(k,0x7d8581,q.map(([x,y,z])=>[x,y-.18,z]),[0,-1,0]);
      for(const x of L)facet(k,0xdadfdf,[[x,6,z0],[x,6,z1],[x,y1-.05,z1],[x,y0-.05,z0]],[x<0?-1:1,0,0]);
      for(const x of L)facet(k,0xdadfdf,[[x,6,z0],[x,6,z1],[x,y1-.05,z1],[x,y0-.05,z0]],[x<0?1:-1,0,0]);
    }
    box(metal,29.75,10.7,-14.45,62,.9,3);box(0x8d9593,29.75,11.25,-14.45,63.5,.25,4);
    for(let i=0;i<=(d?8:4);i++)for(const z of [-8,-21.6]){const x=-1+i*61.5/(d?8:4);box(0x3f8f7a,x,3.1,z,.3,6.2,.3);if(d)k.beam(0x3f8f7a,[x,4.8,z],[x,6.4,z+(z<-10?1.8:-1.8)],.09);}
    for(const [x,o] of [[-2.1,-1],[61.6,1]])sign(k,wall(x,-13,o*pi/2,10),'KUTOARJO',7,1.1,'#2b4aa0',.1);
    // Lower platform roofs on both sides.
    for(const [x,w,c] of [[-46.5,88,metal],[91.5,58,0xa08c74]]){pitched(k,x,-10.8,w,7.8,4.9,1,c);for(let i=0;i<=(d?w/8:4);i++)for(const z of [-8.4,-13.2])box(0x3f8f7a,x-w/2+1.5+i*(w-3)/Math.floor(d?w/8:4),2.5,z,.24,5,.24);}
  }

  return [
    {group,id:'kutoarjoKA',name:'Stasiun Kutoarjo',kind:'transit',h:14,parts:['peronKTA','peronKTAb'],pad:8,draw:site(kutoarjo),view:{zoom:92,bearing:165,pitch:21}}
  ];
}
