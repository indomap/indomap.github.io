import { mass, vec } from '../../../src/models/state-companies/kit.js';
import { facet, pitched, raised, round, row, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    cibodasGarden:[19120,61400,.25,54,24,14,[[-27,-12,27,-12,27,12,-27,12]]],
    istanaCipanas:[22790,61057,1.7884,36.8,60,16,[[11.4,-27,11.4,-5.6,18.4,-5.6,18.4,10.2,9.9,10.2,9.9,30,-9.2,30,-9.2,9.4,-17.3,9.4,-17.3,-5.4,-11,-5.4,-11,-27]]],
    kolamCipanas:[22833,61054.1,1.7884,13.2,13.2,5,[[6.6,0,5.7,3.3,3.3,5.7,0,6.6,-3.3,5.7,-5.7,3.3,-6.6,0,-5.7,-3.3,-3.3,-5.7,-0,-6.6,3.3,-5.7,5.7,-3.3]]],
    gunungPadang:[24472.4,89853.9,-2.897,66,170,30,[[33,76,4,85,-4,85,-33,76,-31,34,-26,22,-20,-3,-17,-30,-17,-69.5,17,-69.5,18,-30,20,-3,26,22,29,34]]]
  };
}

export function rows({ pi, drum, post, ball, spire, terrace, flank, basalt, upright, cjr }){
  // Cipanas Palace: a white timber hall in chalet style looking east to a fountain.
  function istanaCipanas(k,p){
    const {box,shape}=k,red=0x8c4030,wood=0xf7f5ee,wallC=0xf1ebd6,brick=0x8d4a2b,shut=0xdfe2da;
    box(0x9f978a,0,.6,-16,21.4,1.2,21.8);box(0x9f978a,.5,.6,2.3,35,1.2,15.2);box(0x9f978a,.4,.6,17.5,17,1.2,16);
    box(wallC,0,3.3,-16,21,4.4,21.4);box(wallC,.5,3.3,2.3,34.6,4.4,14.8);box(wallC,.4,3.3,13,16.2,4.4,8);
    pitched(k,.5,2.3,37,17.4,5.5,3.3,red);pitched(k,0,-14.4,26,23.6,5.5,3.5,red,pi/2);pitched(k,.4,14.9,27.6,20.4,5.5,4.1,red,pi/2);
    for(const s of [-1,1]){
      facet(k,wood,[[.5+s*17.4,5.4,-5],[.5+s*17.4,5.4,9.6],[.5+s*17.4,8.6,2.3]],[s,0,0]);
      row(k,wall(.5+s*17.3,2.3,s*pi/2,14),3,2.2,2.3,1.6,{color:shut,trim:wood});row(k,wall(s*10.5,-16,s*pi/2,20),5,2.2,2.3,1.7,{color:shut,trim:wood});
      row(k,wall(s*13.4,9.7,0,8),2,2.2,2.3,1.6,{color:shut,trim:wood});
    }
    facet(k,wood,[[-10,5.4,-26.75],[10,5.4,-26.75],[0,8.7,-26.75]],[0,0,-1]);row(k,wall(0,-26.7,pi,20),5,2.2,2.3,1.7,{color:shut,trim:wood});
    // Glazed verandas with arched heads on both sides of the front wing.
    for(const s of [-1,1]){const f=wall(.4+s*8.1,14.6,s*pi/2,12);row(k,f,6,2,2.8,1.6,{geo:round,color:0x9fbcc0,trim:wood});const g=k.frame(f.x,f.z,f.yaw);g(wood,0,1.7,.2,12.4,.7,.3);}
    // Front gable: boards, brackets, fretwork, finial and the golden Garuda.
    const v=24.6,y=5.6,x=.4;
    facet(k,wood,[[x-7.6,y+.5,v],[x+7.6,y+.5,v],[x+7.6,y+1,v],[x,y+3.75,v],[x-7.6,y+1,v]],[0,0,1]);
    if(k.detail)for(let i=-14;i<=14;i++)box(0xdcd9ce,x+i*.5,y+.5+(3.1-Math.abs(i)*.19)/2,v+.05,.06,3.1-Math.abs(i)*.19,.08);
    for(const s of [-1,1]){
      k.beam(wood,[x+s*10.3,y+.1,28.75],[x,y+4.35,28.75],.24);k.beam(wood,[x+s*7.4,y+.6,v+.15],[x,y+3.5,v+.15],.1);
      if(k.detail)for(let i=0;i<22;i++)box(wood,x+s*(.4+i*.45),y+4.62-i*.186,28.75,.2,.3,.1);
      k.beam(wood,[x+s*7.4,y-.9,v],[x+s*8.6,y+.6,28.4],.14);k.beam(wood,[x+s*4,y+.6,v],[x+s*4.4,y+2.3,28.4],.12);
      for(const t of [1,-1])box(0x6d6a60,x+s*4.6,y+1.35,v+.08,.24,.24,.1);
    }
    facet(k,wood,[[x-2.6,y+3.2,28.7],[x+2.6,y+3.2,28.7],[x,y+4.2,28.7]],[0,0,1]);shape(spire,wood,x,y+5.5,28.7,.34,1.9,.34);
    box(0xc9992e,x,y+1.9,v+.3,.5,.95,.2);for(const s of [-1,1]){k.beam(0xc9992e,[x,y+1.75,v+.3],[x+s*.8,y+2.3,v+.3],.16);k.beam(0xc9992e,[x+s*.7,y+2.3,v+.3],[x+s*.66,y+1.6,v+.3],.13);}box(0xc9992e,x,y+1.3,v+.3,.9,.2,.2);
    // Lean-to roof and the porch: four posts on brick pedestals, marble steps.
    facet(k,red,[[x-7.6,y+.5,v],[x+7.6,y+.5,v],[x+8.5,y-.35,28.3],[x-8.5,y-.35,28.3]]);facet(k,wood,[[x-7.6,y+.35,v],[x+7.6,y+.35,v],[x+8.5,y-.5,28.3],[x-8.5,y-.5,28.3]],[0,-1,0]);
    for(const s of [-1,1])facet(k,red,[[x+s*7.6,y+.5,v],[x+s*8.5,y-.35,28.3],[x+s*8.1,y-.35,v-4.5],[x+s*7.6,y+.5,v-4.5]]);
    if(k.detail)for(let i=-18;i<=18;i++)box(wood,x+i*.46,y-.62,28.25,.34,.4,.08);else box(wood,x,y-.6,28.25,17,.4,.08);
    box(0xe9dfc6,x,1.3,22.4,15.6,.12,10.8);box(0x9f978a,x,.6,24.6,15.2,1.2,5);
    for(const u of [-7,-2.5,2.5,7]){
      const e=Math.abs(u)>5,w=e?1.9:.9;box(brick,x+u,1.05,27.3,w,2.1,2.2);box(0xa9653f,x+u,2.15,27.3,w+.15,.16,2.35);if(k.detail)for(let i=0;i<4;i++)box(0x6f3820,x+u,.4+i*.45,27.3,w+.03,.05,2.23);
      for(const o of e?[-.6,.6]:[0]){box(wood,x+u+o,3.55,27.6,.24,2.7,.24);box(wood,x+u+o,2.5,27.6,.42,.5,.42);}
      if(e&&k.detail)for(let i=0;i<4;i++)k.beam(wood,[x+u-.6,2.5+i*.6,27.6],[x+u+.6,3.1+i*.6,27.6],.05);
      for(const s of [-1,1])if(Math.abs(u+s*2)<7)k.beam(wood,[x+u,3.9,27.6],[x+u+s*1.4,4.85,27.6],.09);
    }
    box(wood,x,4.95,27.6,15.4,.22,.26);
    for(const u of [-4.75,0,4.75])for(let i=0;i<7;i++)box(i%2?0xe8dcc0:0xdccba6,x+u,1.25*(1-i/7)/2,26.6+i*.42,u?3.2:4,1.25*(1-i/7),.44);
    for(const u of [-4,0,4]){box(shut,x+u,2.8,17.1,1.9,3,.14);box(0x90a0a0,x+u,3.1,17.2,1.3,1.8,.1);}k.light(0xffe9b0,x,4.2,22.5,.7,.6,.7);
    // Lookout above the crossing, a small gabled lantern with a mast.
    box(wood,2,9.4,.4,4,2.6,4);row(k,wall(2,2.4,0,4),3,8.9,1.3,.9,{color:0x8fa9ad});row(k,wall(2,-1.6,pi,4),3,8.9,1.3,.9,{color:0x8fa9ad});for(const s of [-1,1])row(k,wall(2+s*2,.4,s*pi/2,4),3,8.9,1.3,.9,{color:0x8fa9ad});
    pitched(k,2,.4,5.6,5.4,10.7,1.3,red,pi/2);for(const s of [-1,1])facet(k,wood,[[-.2,10.8,.4+s*2.5],[4.2,10.8,.4+s*2.5],[2,11.9,.4+s*2.5]],[0,0,s]);k.shape(post,0xd8dcdc,2,13.6,.4,.1,3.4,.1);
    // Round pool with a petalled rim and a tiered fountain.
    const c={x:-6.4,z:42.6};shape(drum,0xe9e4d6,c.x,.3,c.z,12.6,.6,12.6);shape(drum,0x5f9ea6,c.x,.4,c.z,11,.62,11);
    for(let i=0;i<24;i++){const a=i*pi/12;k.frame(c.x,c.z,a)(i%2?0xf4f1e6:0xd8d2c2,0,.62,5.85,1.35,.5,.8);}
    for(const [d,h,w] of [[1.4,1,3.4],[.8,2,2],[.4,2.7,1]]){shape(drum,0x4c4f4a,c.x,h-.35,c.z,d,1,d);shape(drum,0x5c5f58,c.x,h+.1,c.z,w,.22,w);}
    if(k.detail)for(let i=0;i<8;i++){const a=i*pi/4;k.beam(0xdcecee,[c.x,3.2,c.z],[c.x+Math.cos(a)*1.4,2.5,c.z+Math.sin(a)*1.4],.05);}
    if(k.detail)for(const s of [-1,1])for(let i=0;i<5;i++)shape(ball,i%2?0xa23a3f:0x5d8a45,s*(11.7+i*1.1),.5,11.2,1.3,1.1,1.3);
  }

  function gunungPadang(k){
    const lawn=0x718c44,tones=[0x5a4f58,0x4c444d,0x6a5e63,0x574e4c,0x736870],near=k.detail;let seed=7;
    const R=(a=1,b=0)=>{seed=seed*16807%2147483647;return b+(a-b)*seed/2147483647;},tone=()=>tones[Math.floor(R()*5)];
    const lie=(u,y,v,yaw=R(pi),l=R(2.2,1))=>{const s=near?1:1.7,d=R(.62,.36)*s;k.shape(basalt,tone(),u,y+d*.3,v,l*s*(near?1:1.6),d,d*1.15,yaw);};
    const stand=(u,y,v)=>{const h=R(1.7,.8);k.shape(near?upright:basalt,tone(),u,y+h/2-.1,v,.55,h,.5,R(pi));};
    for(const [a,b,c,d,y] of terrace)mass(k,vec([d,c,b,a]),-6,y,{style:'plain',wall:0x5e5558,roof:lawn,parapet:0});
    // Grassy flanks lead from the walls down to the ridge.
    const rim=[];flank.forEach(([u,v,y],i)=>{const [a,b,c]=flank[(i+1)%flank.length],n=Math.max(1,Math.round(Math.hypot(a-u,b-v)/(near?4:15)));for(let j=0;j<n;j++)rim.push([u+(a-u)*j/n,y+(c-y)*j/n,v+(b-v)*j/n]);});
    const foot=rim.map(([u,y,v],i)=>{const N=rim.length,a=rim[(i+N-1)%N],b=rim[(i+1)%N],l=Math.hypot(b[0]-a[0],b[2]-a[2]),nx=(a[2]-b[2])/l,nz=(b[0]-a[0])/l;let d=0;while(d<15&&y-d*.95>k.ground(u+nx*d,v+nz*d)-.6)d+=.5;return [u+nx*d,y-d*.95,v+nz*d];});
    rim.forEach((q,i)=>{const j=(i+1)%rim.length,c=[0x4d6a31,0x48642e,0x516e34][i%3];facet(k,c,[q,rim[j],foot[j]]);facet(k,c,[q,foot[j],foot[i]]);});
    // The stone-strewn face between the first two terraces.
    const at2=t=>[-15+2*t,17-1.5*t,33.6-11.6*t,5.3+9.5*t],A=at2(0),B=at2(1);
    facet(k,0x6f7550,[[A[0],A[3],A[2]],[A[1],A[3],A[2]],[B[1],B[3],B[2]],[B[0],B[3],B[2]]],[0,1,1]);
    for(const i of [0,1])facet(k,0x5e5558,[[A[i],A[3],A[2]],[B[i],B[3],B[2]],[B[i],0,B[2]],[A[i],0,A[2]]],[i?1:-1,0,0]);
    for(let i=0,n=near?330:36;i<n;i++){const t=R(),[a,b,v,y]=at2(t);lie(R(b,a),y,v,R(.7,-.7));}
    // Walls: columns laid along every edge, course upon course.
    const edge=([a,b],[c,d],y,drop)=>{const l=Math.hypot(c-a,d-b),yaw=Math.atan2(b-d,c-a),nx=(b-d)/l,nz=(c-a)/l,n=Math.round(l/(near?1.7:7));
      for(let j=0;j<drop;j++)for(let i=0;i<n;i++){const t=(i+R(.9,.1))/n,o=(j?.25:-.1)+j*.12;lie(a+(c-a)*t+nx*o,y+.05-j*(near?.62:1.1),b+(d-b)*t+nz*o,yaw+R(.22,-.22),R(2.3,1.4));}};
    terrace.forEach(([a,b,c,d,y],i)=>{const m=near?1:.3;
      edge(b,a,y,Math.ceil((i?[0,1,2,3,4][i]:5)*m));edge(c,b,y,Math.ceil((i?3:4)*m));edge(a,d,y,Math.ceil((i?3:4)*m));if(i===4)edge(d,c,y,3);});
    // Rooms marked by upright columns, and the heap called masigit.
    const room=(u,v,w,d,y,yaw=0)=>{const p=Math.cos(yaw),q=Math.sin(yaw),n=2*(w+d),step=near?.95:4.4;for(let s=0;s<n;s+=step){const [a,b]=s<w?[s,0]:s<w+d?[w,s-w]:s<2*w+d?[2*w+d-s,d]:[0,n-s],x=a-w/2,z=b-d/2;stand(u+x*p+z*q,y,v-x*q+z*p);}};
    room(-8.5,45,5,12,5.4);room(-16.5,49,8.5,6.5,5.4,.05);room(-16.8,40,7,7,5.4,.05);room(11.5,38.5,7,5.6,5.4);room(12.5,51,6.5,5.5,5.4,.2);
    for(let i=0;i<4;i++)k.shape(drum,[0x716b57,0x7d7a55,0x716b57,0x7d7a55][i],.4,5.6+i*.7,41,7.6-i*1.5,.9,15.5-i*3);
    for(let i=0,n=near?170:20;i<n;i++){const a=R(2*pi),r=Math.sqrt(R());lie(.4+Math.cos(a)*r*3.9,5.5+2.8*(1-r),41+Math.sin(a)*r*7.8,R(pi));}
    room(7,9,6.5,6.5,14.8,.1);room(-6,2,4.5,5,14.8);room(-3.4,-15.8,4,4.3,15.2);room(-3.8,-27.4,4.6,4.4,16.2,.2);room(0,-46.2,3,3,18.4);room(4.4,-55.4,5,6,18.4);room(-4.4,-55.4,5,6,18.4);
    for(const [u0,u1,v0,v1,y,n] of [[-20,20,35,60,5.4,150],[-10,12,-2,21,14.8,130],[-8.5,1,-20,-4,15.2,60],[-8,2,-38,-23,16.2,26],[-7.6,7.6,-60,-41,18.4,70]])for(let i=0;i<(near?n:n/12);i++)lie(R(u1,u0),y,R(v1,v0));
    // The old stair climbs to the northern wall.
    for(let i=0;i<14;i++)k.box(i%2?0x7a7072:0x6a6064,0,5-i*.6-3,62+i*1.5,2.4,6,1.52);
    for(const s of [-1,1])for(let i=0;i<(near?14:0);i++)stand(s*1.05,5-i*.6,62+i*1.5);
    for(const [u,v,h] of [[-7,24.6,11],[3.4,-51,10],[-6.4,-44,7],[15,57,7],[17.4,44.6,6],[-20,55,7],[7.4,-32,6]]){const t=terrace.find(q=>v<=q[0][1]&&v>=q[2][1]);const y=t?t[4]:12.6;raised(k,y).tree(u,v,h);}
  }

  return [
    {id:'cibodasGarden',group:cjr,name:'Kebun Raya Cibodas',kind:'park',h:18,pad:43,view:{zoom:155,pitch:37},draw:k=>{
      const glass=0x8bbeb7,white=0xf7f5eb;
      for(const x of [-17,0,17]){
        const h=x?4:6;
        k.box(glass,x,h/2,0,16,h,23);
        pitched(k,x,0,24,16,h,4,glass,pi/2);
        for(let i=-4;i<=4;i++)for(const s of [-1,1]){
          k.box(white,x+s*8,h/2,i*2.9,.26,h,.24);
          k.beam(white,[x+s*8,h+.42,i*2.9],[x,h+4.42,i*2.9],.16);
          k.box(white,x+i*1.96,h/2,s*11.55,.18,h,.18);
        }
        k.box(white,x,h,11.6,16,.35,.34);
      }
      k.box(0xe5dac0,0,.18,29,5,.36,35);
      for(const s of [-1,1])for(let i=0;i<9;i++){
        k.tree(s*(36+7*Math.cos(i)),i*9-35,10+i%5);
        k.box(0x497d38,s*10,.31,15+i*3,10,.62,2);
        const petals=i%2?0xffbc58:0xe86182;
        if(k.detail)for(let j=0;j<9;j++)k.shape(ball,petals,s*(6+j),.73,15+i*3+.3*Math.sin(j),1.2,.8,1.1);
        else k.box(petals,s*10,.76,15+i*3,9,.4,1.5);
      }
    }},
    {id:'istanaCipanas',group:cjr,name:'Istana Cipanas',alias:['Istana Kepresidenan Cipanas'],kind:'culture',h:16,parts:['kolamCipanas'],pad:3,draw:istanaCipanas,view:{zoom:78,bearing:104,pitch:20}},
    {id:'gunungPadang',group:cjr,name:'Situs Gunung Padang',alias:['Situs Megalitikum Gunung Padang'],kind:'culture',h:32,pad:2,base:952,draw:gunungPadang,view:{zoom:130,bearing:214,pitch:32}}
  ];
}
