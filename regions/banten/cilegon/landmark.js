import { mass, vec, walls } from '../../../src/models/state-companies/kit.js';
import { sign, soft } from '../../../src/models/bsd-landmarks.js';
import { facet, hipped, pitched, row, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    pelabuhanMerak:[-92455.3,-27144.3,1.0786,257.5,98.6,19.0,[[60.1,-45.9,57.6,-48.9,53.6,-49.3,-113.1,-48.6,-128.2,-34.1,-128.8,-31.9,-92.4,3.5,-89.6,4.5,-85.8,4.8,-78.8,2.3,-62.7,-11.1,-59.2,-11.0,-53.3,-6.3,-50.8,-5.8,-44.1,-6.9,-37.6,-10.9,-34.2,-10.2,24.8,48.3,26.7,49.3,29.8,48.6,31.0,47.3,46.3,2.8,127.4,33.5,128.8,29.0,48.3,-1.8,50.0,-7.2,58.4,0.8,64.9,3.4,67.1,-0.5,52.2,-16.6,60.1,-43.2]]],
    stasiunMerak:[-92777.5,-27750.0,-0.4032,44.9,12.6,9.0,[[-22.4,-6.3,-22.5,6.3,22.4,6.3,22.5,-6.3]]]
  };
}

export function rows({ white, stone, tile, teak, ink, glass, navy, orange, gold, steel, pi, dome, along, palm, group }){
  // Double-ended vehicle deck, painted waterline, open ramps and twin wheelhouses.
  // Sosoro has two rounded triangular courts, a round skylight and a triangular one.
  function sosoro(k){
    const wing=soft(vec([[-126,-32],[-111,-48],[62,-48],[29,51],[-34,-10],[-55,-8],[-89,7]]),10);
    const band=(path,y,h,color,roof=color)=>mass(k,path,y,y+h,{style:'plain',wall:color,roof,parapet:0});
    band(wing,0,4,stone);
    mass(k,wing,4,15,{style:'curtain',glass,trim:white,bay:3.2,floor:5,roof:white,parapet:.7});
    band(wing,7.5,2.9,orange);
    band(wing,14.8,1.2,white,0xbfc6c5);
    walls(wing,(a,b,len,x,z,yaw)=>{
      if(len<10)return;
      const f=k.frame(x,z,yaw);
      f(navy,0,6.9,.35,len,1,.9);
      f(white,0,15.6,.4,len,1.2,1.3);
      for(let i=1;i<len/5;i++)f(white,-len/2+5*i,12.6,.2,.28,4.5,.7);
    });
    for(const [u,v,w] of [[-85,-23,32],[17,-12,63]]){
      if(u<0){
        k.shape(dome,0x3197bf,u,16,v,w,12,w);
        if(k.detail)for(let j=0;j<12;j++){
          const phi=j*pi/6;
          const rib=a=>[u+16.1*Math.cos(phi)*Math.cos(a),16+6.1*Math.sin(a),v+16.1*Math.sin(phi)*Math.cos(a)];
          for(let n=0;n<6;n++)k.beam(white,rib(n*pi/12),rib((n+1)*pi/12),.095);
        }
      }
      else{
        const base=[[-23,-34],[46,-34],[26,27]];
        base.forEach(([x,z],i)=>{
          const [a,b]=base[(i+1)%3];
          facet(k,0x4d9db8,[[x,16.3,z],[a,16.3,b],[u,22,v]]);
          k.beam(white,[x,16.5,z],[u,22.2,v],.48);
          if(k.detail)for(let j=1;j<8;j++){
            const t=j/8;
            k.beam(0x9ecbd2,[x+(a-x)*t,16.4,z+(b-z)*t],[u,22.1,v],.12);
            k.beam(0x9ecbd2,[x+(u-x)*t,16.4+5.7*t,z+(v-z)*t],[a+(u-a)*t,16.4+5.7*t,b+(v-b)*t],.1);
          }
        });
      }
    }
    for(const path of [[[-114,-41],[51,-41],[27,39],[-32,-17],[-62,-17],[-89,-1]], [[-111,-37],[45,-37]]]){
      const line=path.length>2?soft(vec(path),9):vec(path);
      for(let i=1;i<line.length;i++){
        const a=line[i-1],b=line[i];
        along(k,a.toArray(),b.toArray())(navy,0,16.6,0,a.distanceTo(b)+.4,1,3);
      }
    }
    sign(k,wall(-30,-48,pi,100),'SOSORO   MERAK',12.6,2.5,'#ffffff',.7);
    // Covered pedestrian bridge to the land side, and the linkspan at berth 6.
    const bridge=along(k,[46,0],[128,31]);
    bridge(white,0,7,0,88,1,6);bridge(steel,0,10.6,0,89,.6,6.4);
    for(let i=-4;i<=4;i++)bridge(white,i*10,5.3,0,.7,10.6,5);
    k.box(0x919899,-64,.35,-66,179,.7,36);
    k.box(steel,-1,-.35,-96,16,2.1,12);
    k.box(steel,-64,-2.4,-84,179,5.3,2.2);
    for(const x of [-7,5])for(const z of [-91,-101])k.box(ink,x,-2.7,z,1.4,5.8,1.4);
    for(const u of [-143,-106,-65,-22]){
      k.box(ink,u,.8,-85,3,2.3,2.4);
      k.box(orange,u,2,-82,2.4,1.3,2.4);
      k.box(steel,u,6,-72,.38,12,.38);
      k.light(white,u,12,-72,1.9,.35,.9);
    }
    if(k.detail)for(let i=0;i<12;i++){
      const u=-138+i*10;
      k.box([white,steel,navy,0xbf4534][i%4],u,1.35,-61,4.7,1.5,2.1);
      k.box(glass,u,2.2,-61,2.8,.8,1.9);
    }

  }

  function stasiun(k,p){
    mass(k,p.path,0,4.7,{style:'plain',wall:white,roof:tile,parapet:0});
    hipped(k,0,0,45,12.6,4.7,4.2,tile,{over:1.4});
    for(const s of [-1,1]){
      const f=wall(0,6.3*s,s===1?0:pi,44);
      row(k,f,13,1.2,2.2,2.4,{color:ink,trim:stone,step:3.35});
      k.box(steel,0,.58,6.33*s,45,1.16,.19);
      for(let i=-6;i<=6;i++){
        const x=i*3.45;
        k.box(white,x,2.5,7.6*s,.36,5,.36);
        k.box(ink,x,.87,7.6*s,.48,1.74,.48);
        if(k.detail)k.beam(teak,[x,3.6,7.6*s],[x+1.25,4.6,7.6*s],.09);
      }
    }
    // Existing tracks run at +10, +14 and on the approach behind the building.
    k.box(stone,0,.36,7.15,82,.72,2.5);
    k.box(gold,0,.74,8.05,82,.04,.32);
    k.box(steel,0,4.6,7.65,77,.24,3.4);
    for(const s of [-1,1])for(const x of [25,31,37])k.box(white,s*x,2.6,7.6,.26,4,.26);
    pitched(k,0,-7,10,10.5,4.6,3.2,0x687575,pi/2);
    facet(k,white,[[-5.25,4.6,-12],[5.25,4.6,-12],[0,7.8,-12]],[0,0,-1]);
    for(const x of [-4.7,4.7])k.box(white,x,2.4,-11.55,.55,4.8,.55);
    k.box(teak,0,2,-6.55,3.5,4,.5);
    k.box(white,0,4.65,-12,10.4,1.2,.36);
    sign(k,wall(0,-12,pi,10),'KAI  Merak',5.1,.97,'#244e79',.3);
    sign(k,wall(0,6.4,0,9),'MERAK',4,.78,'#1d3958',.23);
    for(const s of [-1,1])palm(k,s*10,-8.9,10);
    if(!k.detail)k.box(steel,26,10,-5,.35,20,.35);
    else{
      // Lattice mast beside the tiled station building.
      for(const s of [-1,1]){
        k.beam(steel,[26+s*1.2,.2,-5],[26+s*.42,17,-5],.095);
        for(let j=0;j<7;j++)k.beam(j%2?white:0xb64532,[26+s*(1.2-j*.11),j*2.4,-5],[26-s*(1.09-j*.11),j*2.4+2.4,-5],.07);
      }
      k.beam(steel,[26,16,-5],[26,20,-5],.1);
    }
    if(k.detail)for(const x of [-16,-9,9,16]){
      k.box(teak,x,1.35,6.95,4,.18,.7);
      for(const i of [-1,1])k.box(ink,x+i*1.6,1,6.95,.16,.7,.55);
    }
  }

  return [
    {group,id:'pelabuhanMerak',name:'Pelabuhan Merak · Terminal Sosoro',alias:['Dermaga Eksekutif Merak','Feri Merak'],kind:'transit',h:23,pad:460,draw:sosoro,view:{scaled:false,minY:-9,zoom:325,bearing:268,pitch:42}},
    {group,id:'stasiunMerak',name:'Stasiun Merak',kind:'transit',h:21,pad:15,draw:stasiun,view:{zoom:61,bearing:160,pitch:24}}
  ];
}
