import { facet, hipped } from '../../../src/models/kawasan/bogor.js';

export function plans(){
  return {
    alunMojokerto:[619414,141711,0,135,139,46,[[-60,-65,63.5,-65.5,67,-59,69,71.5,-65,73,-64.5,-58]]]
  };
}

export function rows({ group, pi, cyl, tip, ball, leafy, above, limb }){
  // Alun-alun Mojokerto: Tugu Wiraraja, a twisted golden pillar on a brick
  // pedestal shaped after Candi Sukuh.
  function wiraraja(k,p){
    const {box,shape,detail,tree}=k,face=(c,y,...q)=>facet(k,c,q.map(([u,v])=>[u,y,v])),red=0xa4492f,pave=0xb3a894,lace=0xe9e2d3,ochre=0xd9a637;
    facet(k,0x7fa552,p.path.map(v=>[v.x,.2,v.y]));
    face(0xa59f94,.4,[-59,-42],[-37,-42],[-24,-20],[-24,16],[-37,34],[-59,34]);
    face(0xb7785f,.4,[-14,57],[17,57],[21,62],[21,71],[-14,71]);
    for(const [x,z,w,d] of [[1.5,-43,13,40],[1.5,41,13,32],[48,-3,8,52],[-62,0,3,134],[2,-63.6,124,3],[2,71.6,130,2.4],[66,3,3,128]])box(pave,x,.32,z,w,.24,d);
    shape(cyl,pave,1.5,.5,-1,29,.6,29);
    // Pedestal with ramps to the north and south, stairs and a door to the west.
    const T=2.5,Z=-1,q=(s,t,f)=>[T+s*(7-2.6*f),13*f,Z+t*(9.5-5*f)];
    for(const [a,b] of [[[-1,1],[1,1]],[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]]])
      facet(k,a[0]+b[0]?red:0x944029,[q(...a,0),q(...b,0),q(...b,1),q(...a,1)],[a[0]+b[0],.4,a[1]+b[1]]);
    box(0xb85c3e,T,13.3,Z,10.4,.8,10.4);box(red,T,14,Z,8.4,.8,8.4);
    for(const s of [-1,1]){
      for(const w of [-1,1]){
        const u=w*2.4,r=(a,y,b)=>[u+1.5+a,y,Z+s*b];
        for(const e of [-.5,.5])facet(k,red,[r(e,.6,7),r(e,8.4,7),r(e,8.4,9),r(e,1.4,25),r(e,.6,25)],[e,0,0]);
        facet(k,0xb85c3e,[r(-.5,8.4,7),r(.5,8.4,7),r(.5,8.4,9),r(-.5,8.4,9)]);facet(k,0xb85c3e,[r(-.5,8.4,9),r(.5,8.4,9),r(.5,1.4,25),r(-.5,1.4,25)]);
      }
      for(let i=0;i<(detail?16:6);i++){const n=detail?16:6,y=7*(1-i/n);box(0x9d9488,1.5,y/2+.3,Z+s*(8+(i+.5)*17/n),3.8,y,17/n+.02);}
      // Brick wing of the door, white lace on the corners.
      box(red,-6.4,4.8,Z+s*4.6,6,9.6,4.2);box(0xb85c3e,-6.4,9.8,Z+s*4.6,6.6,.6,4.8);
      for(let i=0;i<4;i++)box(lace,-9.5,8.6-i*.9,Z+s*(5.8-i*.5),.2,.8,2.2-i*.5);
      for(let i=0;i<4;i++)box(lace,T-5.05+i*.1,12.4-i*.7,Z+s*(3.9-i*.35),.4,.6,1.8-i*.4);
      box(red,-13,2,Z+s*3.6,8,4,.8);box(0xb85c3e,-13,4.15,Z+s*3.6,8.4,.3,1.2);
    }
    box(red,-5.6,8.9,Z,5.2,1.6,5.4);box(0x1f1a18,-7.6,5.4,Z,.4,5.6,5);box(red,-8,5.4,Z,.7,5.6,.8);
    for(let i=0;i<8;i++)box(0x9d9488,-16.6+i,.3+i*.17,Z,1.05,.6+i*.34,6.4);
    // Lotus and the pillar, one full turn on its way up.
    for(let r=0;r<(detail?2:1);r++)for(let i=0;i<10;i++){
      const a=(i+r*.5)*pi/5,c=(o,y,b=0)=>[T+Math.sin(a+b)*o,y,Z+Math.cos(a+b)*o],m=r?.8:0;
      for(const s of [-1,1]){facet(k,r?ochre:0xb9862a,[c(1.6,14.4+m*2),c(3.4-m,15.4+m*2,s*.3),c(3.9-m,17+m*2)],[Math.sin(a),.2,Math.cos(a)]);facet(k,0x8f6720,[c(1.6,14.4+m*2),c(3.4-m,15.4+m*2,s*.3),c(3.9-m,17+m*2)],[-Math.sin(a),.8,-Math.cos(a)]);}
    }
    const n=detail?30:10,m=detail?12:6,ring=(i,j)=>{const t=i/n,b=j*2*pi/m,o=(2.1-t*1.05)*(1+.17*Math.cos(3*b)),a=b+t*pi*2.2;return [T+Math.sin(a)*o,16+t*25,Z+Math.cos(a)*o];};
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){const g=[ring(i,j),ring(i,j+1),ring(i+1,j+1),ring(i+1,j)],c=g[0];facet(k,Math.cos(3*(j+.5)*2*pi/m)>0?0xe8b94a:0xc08c2c,g,[c[0]-T,0,c[2]-Z]);}
    shape(cyl,ochre,T,41.2,Z,2.7,.5,2.7);shape(ball,0xe8b94a,T,42.2,Z,1.7,2,1.7);shape(tip,0xf3e3b0,T,44.1,Z,.8,2.6,.8);
    // Split gates of brick: a pair with long walls to the west, others north and south.
    const split=(x,z,yaw,gap)=>{const f=k.frame(x,z,yaw);for(const s of [-1,1])for(let i=0;i<5;i++)f(i%2?0xb85c3e:red,s*(gap+2.4-i*.42),.9+i*1.25,0,4-i*.84,1.3,2-i*.2);};
    split(4,-62,0,3);split(3,70,0,3);
    for(const [v,s] of [[-19.5,-1],[13,1]]){
      box(red,-43,3,v,8,6,1.4);box(0xb85c3e,-43,6.2,v,8.6,.4,2);
      for(let i=0;i<5;i++){box(red,-47,2.6+i*.25,v+s*(2+i*4),1.2,5.2+i*.5,4);for(let j=0;j<(detail?3:1);j++)box(lace,-47.7,4.4+i*.4-j*.8,v+s*(1.4+i*4+j),.2,.7,1.4);}
    }
    for(const [x,z] of [[-51,-53],[59,60]]){box(red,x,.5,z,14,.7,13);for(let i=0;i<3;i++)box(i%2?0xb85c3e:red,x,1.2+i*.9,z,5-i*1.4,1,5-i*1.4);}
    // Three open halls along the east side.
    for(const z of [-18.5,-3,13.4]){
      box(0xc9b79f,59,.5,z,15,.7,14.6);
      for(const s of [-1,1])for(const t of [-1,0,1])box(0x9a4a30,59+s*6.4,2.4,z+t*6,.6,4.2,.6);
      hipped(k,59,z,14.4,14,4.5,2,0xcf6f3a,{over:.8,cut:.45});hipped(k,59,z,7.6,7.2,6.6,3.6,0xcf6f3a,{over:.4});
    }
    shape(cyl,0x7d97ad,33,.7,-13,12,.8,12);for(let i=0;i<8;i++)box(0x4f7fa8,33+Math.sin(i*pi/4)*4.6,1.6,-13+Math.cos(i*pi/4)*4.6,1,1.6,1);
    const step=detail?9:19;
    for(let x=-56;x<60;x+=step)for(let z=-59;z<68;z+=step){
      const g=Math.sin(x*2.3+z*1.1)*31.7,j=g-Math.floor(g),u=x+j*4,v=z-j*4;
      const wood=u<-7&&u>-52&&(v<-31&&!(u<-41&&v<-44)||v>36&&v<66&&u<-17)||u>12&&u<48&&(v<-34||v>36&&v<66)||u>-24&&u<-16&&Math.abs(v)>20;
      if(wood)tree(u,v,(detail?8:13)+j*4);
    }
    for(let i=0;i<7;i++)for(const x of [-7,10])for(const s of [-1,1]){
      const z=s*(29+i*5);if(!detail&&i%3||z>55)continue;
      k.beam(0x8a7a66,[x,.4,z],[x,8,z],.18);for(let j=0;j<5;j++){const a=j*1.26;if(!detail){k.beam(leafy,[x,8,z],[x+Math.sin(a)*2.2,7.9,z+Math.cos(a)*2.2],.3);continue;}limb(k,leafy,[[x,8,z],[x+Math.sin(a)*1.4,8.5,z+Math.cos(a)*1.4],[x+Math.sin(a)*2.4,7.2,z+Math.cos(a)*2.4]],.3,.12);}
    }
  }

  return [
    {group,id:'alunMojokerto',name:'Alun-Alun Mojokerto · Tugu Wiraraja',alias:['Alun-Alun Mojokerto','Alun-Alun Wiraraja'],kind:'park',h:46,pad:6,draw:above(wiraraja,.5),view:{zoom:128,bearing:-72,pitch:22}}
  ];
}
