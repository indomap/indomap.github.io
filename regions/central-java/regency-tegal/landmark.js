import * as THREE from 'three';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { grow, vec } from '../../../src/models/state-companies/kit.js';
import { facet, hipped, row, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    guciForest:[257790,111528,-1.042,60,48,20,[[-30,-24,30,-24,30,24,-30,24]]]
  };
}

export function rows({ group, pi, glass, dark, wood, cone, rock, jar, flat, arc }){
  function pool(k,path,y,color){
    const m=k.m,n=m.next;m.c.setHex(color);
    for(const q of path)m.vertex(q.x,y,q.y,q.x,q.y,4);
    for(const t of THREE.ShapeUtils.triangulateShape(path,[])){
      const [a,b,c]=t.map(i=>path[i]),up=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)<0;
      m.indices.push(n+t[0],n+t[up?1:2],n+t[up?2:1]);
    }
  }

  // Guci: hot pools among tall pines, with stone water jars around the rim.
  function guci(k){
    const {box,shape}=k,lava=0x67655f,wet=0x4c4b48;
    flat(k,vec([[-30,-24],[30,-24],[30,24],[-30,24]]),0,.3,0x8f8a7c);
    const main=vec([[-23,-7],[-19,-9.5],[2,-9.5],[8,-6],[11.5,-3],[11,1.5],[6,4],[-4,4.5],[-12,6],[-20,5.5],[-24,1]]);
    flat(k,grow(main,.9),.3,1,lava);pool(k,main,1.16,0x2c5560);
    const kids=arc(20,5,1,0,2*pi,18).slice(0,-1).map(([x,z])=>[20+(x-20)*5.6,5+(z-5)*7]);
    flat(k,arc(19,7,1,0,2*pi,18).slice(0,-1).reverse().map(([x,z])=>new THREE.Vector2(19+(x-19)*9.5,7+(z-7)*11)),.3,.52,0xa95f45);
    flat(k,grow(vec(kids),.6),.5,.95,wet);pool(k,vec(kids),1.1,0x46b7ad);
    const pot=(x,z,s=1)=>{box(lava,x,1.15,z,1.15*s,1.7,1.15*s);k.detail?shape(jar,0x8a8780,x,2,z,1.8*s,2*s,1.8*s):shape(rock,0x8a8780,x,2.8,z,1.6*s,1.5*s,1.6*s);};
    const rim=(path,gap)=>{for(let i=0;i<path.length;i++){const a=path[i],b=path[(i+1)%path.length],l=a.distanceTo(b),n=Math.max(1,Math.round(l/gap));for(let j=0;j<n;j++){const q=a.clone().lerp(b,j/n);pot(q.x,q.y);}}};
    rim(grow(main,.6),k.detail?4.6:9);rim(grow(vec(kids),.4).filter((_,i)=>i%3===0),40);
    // Small stone shrines standing in the water.
    for(const [x,z] of [[-13,-3],[-6,-4.5],[1,-2]]){
      for(let i=0;i<5;i++)box(i%2?0x7b776e:lava,x,1.3+i*.75,z,2.6-i*.42,.8,2.6-i*.42);
      shape(cone,lava,x,5.5,z,1.1,1.6,1.1);
      if(k.detail)for(let i=0;i<4;i++)k.beam(0xe9f5f6,[x+1.1*Math.sin(i*pi/2),2.6,z+1.1*Math.cos(i*pi/2)],[x+2.2*Math.sin(i*pi/2),1.2,z+2.2*Math.cos(i*pi/2)],.08);
    }
    // Terrace of wooden cabins behind a lava-stone wall.
    box(lava,-13,1.5,-19,33,2.5,9);box(0x7f9a56,-13,2.8,-19,32.4,.16,8.4);
    for(let i=0;i<5;i++){
      const x=-26+i*6.5;
      box(0x9c6a3e,x,4.8,-19.4,4.2,3.4,4);box(wood,x,3.2,-16.9,4.6,.3,1.6);
      hipped(k,x,-19.2,4.2,4.6,6.5,2.1,0xa98a5c,{over:.9,eave:wood});
      row(k,wall(x,-17.4,0,4),2,3.7,.9,1.8,{color:glass,trim:0xd8b98a,step:1.8});
      if(k.detail){box(wood,x,4.3,-16.2,4.6,.12,.12);for(const s of [-1,0,1])box(wood,x+s*2.2,3.8,-16.2,.12,1,.12);}
    }
    for(let i=0;i<8;i++)box(0x7b776e,-1,2.6-i*.3,-14.2+i*.55,4.5,.3,.7);
    // Changing rooms with two green slides through the stone wall.
    box(lava,11,2.6,-17,12,4.8,11);box(0xdad3bd,11,5.2,-17,13,.4,12);
    box(dark,8.5,2.3,-11.4,5.4,3.4,.2);
    for(const s of [-1,1])for(let i=0;i<5;i++)facet(k,0x9ad03a,[[8.5+s*1.3-.75,3.2-i*.4,-11.2+i*.75],[8.5+s*1.3+.75,3.2-i*.4,-11.2+i*.75],[8.5+s*1.3+.75,2.8-i*.4,-10.45+i*.75],[8.5+s*1.3-.75,2.8-i*.4,-10.45+i*.75]]);
    // Thatched shelters along the deck.
    for(const [x,z] of [[-22,14],[-14,15.5],[-6,14],[2,15.5],[8,19],[27,-6],[27.4,-13]]){
      for(const s of [-1,1])for(const t of [-1,1])box(wood,x+s*1.2,1.5,z+t*1.2,.18,2.6,.18);
      box(0xa8814f,x,1.1,z,2.2,.12,1);shape(cone,0xc9ab6d,x,3.7,z,4.8,2,4.8);
    }
    box(wood,-14,3.6,22.8,11,2.1,.25);for(const s of [-1,1])box(wood,-14+s*5.1,1.6,22.8,.4,3,.4);
    sign(k,wall(-14,22.95,0,11),'GUCI FOREST',3.6,1.2,'#f6e6b8',.05);
    // Pines: bare trunks under narrow crowns.
    const pines=[[-27,-12],[-28,-3],[-27.5,7],[-26,18],[-18,19],[-9,10],[-10,20],[-2,9],[-2,20],[5,9],[13,14],[12,20.5],[21,20],[27.5,16],[27,3],[14.5,-6],[20.5,-9],[21,-20],[27,-19],[3.5,-13],[-17,-12],[-8,-12.5],[-29,-22],[3.2,-21.5],[-19.5,10.5],[28,9.5]];
    for(const [x,z] of pines){
      const h=15.5+3.6*Math.abs(Math.sin(x*3+z));
      shape(cone,0x6d4c37,x,h*.4,z,.9,h*.8,.9);
      const n=k.detail?6:2;
      for(let i=0;i<n;i++){const t=i/n,w=4.3-3*t;shape(rock,i%2?0x43693f:0x557f48,x+Math.sin(i*2.4+x)*w*.16,h*(.56+t*.44),z+Math.cos(i*2.4+x)*w*.16,w,h*(k.detail?.15:.34),w,i);}
    }
  }

  return [
    {group,id:'guciForest',name:'Pemandian Air Panas Guci',alias:['Guci Forest','Pemandian Guci Tegal'],kind:'landmark',h:20,pad:4,draw:guci,view:{zoom:54,bearing:-28,pitch:48}}
  ];
}
