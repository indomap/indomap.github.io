import * as THREE from 'three';
import { sign } from '../../../src/models/bsd-landmarks.js';
import { facet, wall } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    ringinContong:[597945.5,150033,0,30,38,26,[[-14.5,-16,-11,-19,4,-19,9.5,-15,13.5,-8,14,-1,12.5,10,10,16,4,17,-1.5,15,-8,6,-13,-3]]],
    museumTebuireng:[597573.76,157792.05,2.925,65,58,31,[[-32.5,-23.5,-10,-22,4,-26,32,-27,32,25,14,31,-14,31,-32.5,21]]]
  };
}

export function rows({ group, pi, white, cyl, bush, leafy, above }){
  // Ringin Contong: the Dutch water tower and the banyan on one traffic island.
  function contong(k,p){
    const {box,shape,beam,detail}=k,yellow=0xe8cf62,emerald=0x1f8a55,cobalt=0x27509c,stone=0x73777a;
    const island=(by,y,c)=>facet(k,c,p.path.map(v=>[v.x*by,y,v.y*by]));
    p.path.forEach((a,i)=>{
      const b=p.path[(i+1)%p.path.length],n=Math.max(1,Math.round(Math.hypot(b.x-a.x,b.y-a.y)/1.5)),yaw=Math.atan2(a.y-b.y,b.x-a.x);
      for(let j=0;j<n;j++){const t=(j+.5)/n,f=k.frame((a.x+(b.x-a.x)*t)*.985,(a.y+(b.y-a.y)*t)*.985,yaw);f(j%2?white:0x2d63b8,0,.25,0,1.5,.5,.5);}
      const f=k.frame((a.x+b.x)*.445,(a.y+b.y)*.445,yaw);f(0xcfcf6a,0,.7,0,n*1.3,1.1,.4);f(0xd77f4e,0,1.35,0,n*1.32,.2,.6);
    });
    island(.98,.2,0xb9a996);island(.88,.6,leafy);
    const X=.5,Z=8.5,r=y=>4-.8*y/17;
    for(const [y,w,h] of [[.9,11,1.8],[2.4,10,1.6]])shape(cyl,stone,X,y,Z,w,h,w);
    shape(cyl,emerald,X,3.3,Z,10.2,.3,10.2);
    for(let i=0;i<8;i++){
      const a=(i+.5)*pi/4,q=(y,o=0)=>[X+Math.sin(a)*(r(y)+o),y,Z+Math.cos(a)*(r(y)+o)],b=a+pi/4,n=y=>[X+Math.sin(b)*r(y),y,Z+Math.cos(b)*r(y)];
      beam(yellow,q(3.2),q(17.4),.42);
      for(const y of [7.4,10.8,14.2])beam(emerald,q(y),n(y),.3);
      if(detail)beam(cobalt,q(3.4,.45),q(17,.45),.12);
    }
    shape(cyl,cobalt,X,10,Z,2,14,2);shape(cyl,yellow,X,5,Z,3.2,3.6,3.2);
    const n=16,tank=(y0,y1,r0,r1,c)=>{for(let i=0;i<n;i++){const a=i*2*pi/n,b=a+2*pi/n,q=(a,r,y)=>[X+Math.sin(a)*r,y,Z+Math.cos(a)*r];facet(k,c,[q(a,r0,y0),q(b,r0,y0),q(b,r1,y1),q(a,r1,y1)],[Math.sin(a+.2),0,Math.cos(a+.2)]);}};
    shape(cyl,emerald,X,17.5,Z,8.6,.5,8.6);tank(17.7,19,3.6,4.9,emerald);tank(19,23.6,4.9,4.9,yellow);
    for(let i=0;i<n;i++){const a=i*2*pi/n;beam(cobalt,[X+Math.sin(a)*4.95,18.6,Z+Math.cos(a)*4.95],[X+Math.sin(a)*4.95,23.7,Z+Math.cos(a)*4.95],.15);}
    shape(cyl,0x8f8a3f,X,21.4,Z,9.95,.16,9.95);shape(cyl,emerald,X,23.9,Z,11.2,.5,11.2);
    k.shape(new THREE.ConeGeometry(.5,1,16),0x3f9b6a,X,24.6,Z,10.6,1,10.6);
    // Banyan with its hanging roots.
    for(let i=0;i<9;i++){const a=i*.7;beam(0x5d4a3a,[Math.sin(a)*(1+i%3),.6,-7+Math.cos(a)*(1+i%3)],[Math.sin(a)*3.4,8,-7+Math.cos(a)*3.4],.3);}
    for(const [x,y,z,w,h] of [[0,8.4,-7,19,9],[-6,7,-9,12,8],[6,7.2,-5,12.6,8.4],[-4,7,-2,11,7.6],[3,7,-12,11.6,8],[-1,12.4,-8,12,7],[4,10.6,-8,10,7]])
      shape(new THREE.IcosahedronGeometry(.5,1),x>0?0x3a6b34:0x44793b,x,y,z,w,h,w);
    box(stone,1.4,1.5,15.4,7.6,1.8,.5);sign(k,wall(1.4,15.65,0,10),'RINGIN CONTONG',1.55,.8,'#f7f4e6',.1);
    if(detail)for(let i=0;i<8;i++){const x=6.2+i%4*1.1,z=-1+i*1.5;box(0xd5d8d6,x,3.6,z,.09,6.4,.09);box([0xd3262b,0x24418c,0xf1c62e,white][i%4],x+.35,5.6,z,.7,2,.06);}
  }

  // Museum Islam Indonesia: a cut pyramid, white tiles on one half and a dark
  // lattice on the other, with terraces in the gap between them.
  function minha(k){
    const {box,beam,detail}=k,tile=0xe9ded5,seam=0xb9aaa0,char=0x3f464c,slab=0x5a6268,H=28;
    const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
    box(0xbdbcb4,0,.25,-1,58,.5,45);
    for(let i=0;i<4;i++)box(0xa9aaa5,0,.2+i*.32,29.6-i*1.1,26-i,.4,2.6);
    box(0xa9aaa5,0,.7,24.4,24,1.4,6);
    const A=[4.5,H,0],B=[10.5,H,0];
    const face=(c,a,b,d,out,line)=>{
      facet(k,c,[a,b,d],out);
      // Courses of tiles, or the crossing bars of the lattice.
      const n=detail?18:6,up=out.map(v=>v*.14);
      const q=(p)=>p.map((v,i)=>v+up[i]);
      for(let i=1;i<n;i++){
        const t=i/n;
        if(line)beam(line,q(mix(a,b,t)),q(mix(a,d,t)),.07);
        else{beam(slab,q(mix(b,d,t)),q(mix(a,d,t)),.17);beam(slab,q(mix(b,d,t)),q(mix(b,a,t)),.17);}
      }
    };
    face(tile,A,[-31.5,.5,-21],[-31.5,.5,19],[-.6,.8,0],seam);
    for(const s of [-1,1]){
      const nw=[-31.5,.5,s>0?19:-21],n=[-10,.5,s*21],e=[3,.5,s*23.5],w=[31,.5,s*24];
      face(tile,A,nw,n,[0,.7,s*.7],seam);
      face(char,B,e,w,[0,.7,s*.7]);
      beam(tile,A,nw,.35);beam(slab,B,w,.6);
      // Dark cheeks of the cut and the grey frame with its strip of glass.
      facet(k,char,[A,n,[-10,.5,0],[4.5,.5,0]],[1,0,0]);facet(k,char,[B,e,[3,.5,0],[10.5,.5,0]],[-1,0,0]);
      beam(char,A,n,.55);beam(slab,B,e,.75);
      facet(k,0x9fb4bb,[mix(B,e,.12),e,[1.6,.5,s*21],mix([9,H,0],[1.6,.5,s*21],.12)],[-.6,.3,s]);
      for(let i=0;i<5;i++){
        const y=.5+i*4.6,t=1-y/H,u=mix([4.5,0],[-10,0],t)[0]+.4,v=mix([9.5,0],[2.4,0],t)[0]-.4,d=s*(20*t-1.2),m=(u+v)/2,l=v-u;
        box(char,m,y+2.3,d-s*2,l,4.6,4);box(0xb9ccd0,m,y+2.6,d+s*.1,l*.9,2.6,.3);
        if(i){box(slab,m,y-.1,d+s*1.4,l+.6,1,3);box(0xe4e7e6,m,y+1.5,d+s*2.7,l,.1,.1);if(detail)for(let j=0;j<=6;j++)box(0xe4e7e6,u+l*j/6,y+.95,d+s*2.7,.07,1.1,.07);}
      }
    }
    // West side: lattice above a white skylight.
    facet(k,char,[B,[31,.5,-24],[31,.5,24]],[.8,.6,0]);
    facet(k,0xf2f1ec,[[24.6,8.9,-15],[30.8,1,-15],[30.8,1,17],[24.6,8.9,17]],[.8,.6,0]);
    box(0xf1efe9,7.6,H-1.6,0,3.8,6,4.4);box(slab,10.4,H-1.8,0,2,5.4,5);
    box(0x4f5a4c,-3.4,3.6,25.2,20.5,5.6,.5);
    ['MUSEUM','ISLAM  INDONESIA',"K.H. Hasyim Asy'ari"].forEach((t,i)=>sign(k,wall(-3.4,25,0,24),t,5.8-i*1.25,1.1,'#f4f5f2',.55));
    for(let i=0;i<8;i++)k.shape(bush,i%2?0xd9b83c:0x5f8f45,-12+i*2.5,1.6,27,2.2,1.2,1.4);
  }

  return [
    {group,id:'ringinContong',name:'Ringin Contong',alias:['Taman Kota Ringin Contong','Menara Air Jombang'],kind:'landmark',h:26,pad:4,draw:above(contong,.6),view:{zoom:52,bearing:28,pitch:16}},
    {group,id:'museumTebuireng',name:'Museum Islam Indonesia · Tebuireng',alias:['Pesantren Tebuireng',"Museum Islam Indonesia KH Hasyim Asy'ari"],kind:'culture',h:31,pad:6,draw:minha,view:{zoom:72,bearing:176,pitch:18}}
  ];
}
