import * as THREE from 'three';
import {white,gold,red,slate,green,wood,roof,globe,cone,circle,cupola,arcade,minaret} from './province-kit.js';
import {site,skin,sides,hall,stairs,ink,cream} from './sumatra-architecture.js';
export {white,gold,red,slate,green,wood,roof,globe,cone,circle,cupola,arcade,minaret,site,skin,sides,hall,stairs,ink,cream};
export {tier,stadium,stilt} from './borneo-kit.js';
export {stiltHouse,prayerHall} from './sulawesi.js';

export const sea=0x25869d,bronze=0x745335,teak=0x663729;
const robe=new THREE.CylinderGeometry(.31,.5,1,18);
const disc=new THREE.CylinderGeometry(.5,.5,1,32).rotateX(Math.PI/2);

export function cross(k,x,y,z,size,c=white){
  k.box(c,x,y,z,size*.1,size,size*.1);
  k.box(c,x,y+size*.19,z,size*.65,size*.1,size*.1);
}

// A gabled roof with an enclosed end wall at each end of the ridge.
export function gable(k,x,z,y,w,d,rise,paint,tiles){
  for(const s of sides){
    skin(k,tiles,(u,v)=>[x+s*(v+1)*w/4,y+rise*(1-v)/2,z+u*d/2],1,1);
    skin(k,paint,(u,v)=>[x+u*w*(1-v)/4,y+rise*(1+v)/2,z+s*(d/2-.38)],1,1);
    for(const t of sides)k.beam(white,[x,y+rise,z+s*d/2],[x+t*w/2,y,z+s*d/2],.16);
  }
}

export function church(k,w,d,h,body,tiles,twin){
  hall(k,0,0,w*.72,d-3,0,h*.36,body,null,5);
  gable(k,0,0,h*.36,w*.8,d,h*.21,body,tiles);
  for(const s of sides)for(let i=0;i<8;i++){
    const z=(i-3.5)*(d-5)/8;
    k.box(ink,s*w*.36,h*.18,z,.4,h*.21,d*.055);
    k.box(white,s*w*.37,h*.18,z-d*.045,1,h*.36,.6);
  }
  const b=w*.23;
  for(const x of twin?[-w*.34,w*.34]:[0]){
    const z=d*.42;
    k.box(body,x,h*.34,z,b,h*.68,b);
    for(const t of [.4,.62,.68])k.box(white,x,h*t,z,b+.65,.5,b+.65);
    for(const s of sides)k.box(ink,x+s*b*.15,h*.54,z+b/2,b*.16,h*.14,.25);
    k.shape(roof,tiles,x,h*.8,z,b*1.18,h*.24,b*1.18);
    cross(k,x,h*.95,z,h*.1);
  }
  k.box(teak,0,2,d*.42+b/2,4,4,.6);
  k.shape(disc,ink,0,h*.32,d*.42+b/2+.3,3,3,.45);
  stairs(k,0,d*.42+b/2,6,.75,4);
}

export function blessing(k,lean){
  const paint=lean?0xd6cfb7:0xe2dcd0,base=lean?20:12;
  if(lean){
    for(let i=0;i<5;i++)k.shape(robe,0x71695e,0,2+i*4,-i*.9,22-i*2,5,18-i*2);
    for(let i=0;i<13;i++){
      const a=i*Math.PI*2/13;
      k.beam(i%2?0x85766b:0x75675d,[9*Math.cos(a),1,7*Math.sin(a)],[4*Math.cos(a),18+i%3,3*Math.sin(a)-4],1.8);
    }
  }else{
    for(let i=0;i<3;i++){
      circle(k,0x9c8977,2+i*4,19-i*4,4);
      circle(k,white,3.6+i*4,23-i*4,.8);
      for(let j=0;j<16;j++){
        const f=k.frame(0,0,j*Math.PI/8);
        f(slate,0,1.9+i*4,9.5-i*2,1.3,2,.36);
      }
    }
  }
  const angle=lean?25*Math.PI/180:0;
  const pos=(x,y,z)=>[x,base+y*Math.cos(angle)-z*Math.sin(angle),y*Math.sin(angle)+z*Math.cos(angle)-(lean?4:0)];
  const limb=(a,b,r)=>k.beam(paint,pos(...a),pos(...b),r);
  skin(k,paint,(u,v)=>{
    const t=(v+1)/2,a=u*Math.PI,r=6-2.6*t+1.4*t**6+(.46-.28*t)*Math.sin(13*a+t*2);
    return pos(r*Math.sin(a),21*t,r*.78*Math.cos(a));
  },k.detail?64:32,7);
  k.shape(globe,paint,...pos(0,21,0),10,6,7);
  k.shape(globe,paint,...pos(0,26,0),5.8,7,5.8);
  const hair=lean?0xb6b4a9:0xb8a281;
  k.shape(globe,hair,...pos(0,26.6,-1.1),6.5,7.2,5.1);
  k.shape(globe,hair,...pos(0,23.7,1.55),3.9,3.6,2.8);
  k.shape(globe,paint,...pos(0,25,2.6),1.1,1.9,1.2);
  for(const s of sides){
    k.shape(globe,hair,...pos(s*2.53,25,-.25),1.65,6.7,3.2);
    const y=lean?22:26,hand=lean?30:28;
    limb([s*1.5,18,3.5],[s*4,22,2.1],.6);
    if(k.detail){
      k.shape(globe,0x776c61,...pos(s*1,26.1,2.72),.94,.28,.28);
      for(let j=0;j<4;j++)k.beam(hair,pos(s*(1+j*.36),29-j*.5,1.6),pos(s*(2+j*.4),23,.9-j*.32),.52);
      k.beam(hair,pos(0,24.6,3),pos(s*1.35,24.1,2.52),.36);
      for(let i=0;i<4;i++)limb([s*15,hand,1.55+i*.33],[s*(16.2+i*.12),hand+(lean?1.7:.4),1.55+i*.33],.16);
    }
    skin(k,paint,(u,v)=>{
      const t=(v+1)/2,a=u*Math.PI;
      return pos(s*(3+7*t),19+(y-20)*t+(3.5-t)*Math.cos(a),.9+(2.5-t*.45)*Math.sin(a));
    },14,4);
    for(let i=0;i<5;i++){
      limb([s*(5-i),2,3-i*.3],[s*(3-i*.65),17,2.75-i*.19],.4);
    }
    limb([s*3,21,0],[s*10,y,1],2.25);
    limb([s*10,y,1],[s*15,hand,2],1.3);
    if(lean)skin(k,paint,(u,v)=>{
      const t=(v+1)/2,a=u*Math.PI;
      return pos(s*(10+4*t+1.6*Math.cos(a)),y+6*t-2*Math.cos(a),1+t+1.9*Math.sin(a));
    },12,3);
    k.shape(globe,paint,...pos(s*15,hand,2),2.3,3,1.6);
    for(let i=0;i<4;i++)limb([s*(i+1)*1.1,0,3.6-i*.32],[s*i*.85,20,3-i*.33],.28);
    if(k.detail)for(let i=0;i<4;i++)limb([s*4,20+i*.4,2],[s*9,y-1+i*.6,2.8],.24);
  }
}

export function figure(k,x,y,z,h,color,arm,skirt=false){
  const p=(u,v,t)=>[x+u*h,y+v*h,z+t*h];
  if(skirt)k.shape(robe,color,...p(0,.26,0),.38*h,.52*h,.33*h);
  else for(const s of sides)k.beam(color,p(s*.09,0,0),p(s*.05,.47,0),h*.054);
  k.shape(globe,color,...p(0,.62,0),h*.32,h*.44,h*.23);
  k.shape(globe,color,...p(0,.9,0),h*.16,h*.21,h*.18);
  for(const s of sides){
    const high=s===1&&arm;
    k.beam(color,p(s*.11,.74,0),p(s*.2,high?.87:.54,.05),h*.043);
    k.beam(color,p(s*.2,high?.87:.54,.05),p(s*.18,high?1.08:.4,.16),h*.036);
  }
}

export function lattice(k,levels,c){
  for(let j=1;j<levels.length;j++){
    const [y,w]=levels[j-1],[top,b]=levels[j];
    k.box(c,0,top,0,b*2+.6,.55,b*2+.6);
    for(const s of sides)for(const t of sides){
      k.beam(c,[s*w,y,t*w],[s*b,top,t*b],.36);
      k.beam(c,[s*w,y,t*w],[-s*b,top,t*b],.16);
      k.beam(c,[s*w,y,t*w],[s*b,top,-t*b],.16);
    }
  }
}

export function tongkonan(k,x,z,scale,tiles){
  const point=(u,y,v)=>[x+u*scale,y*scale,z+v*scale];
  const box=(c,u,y,v,w,h,d)=>k.box(c,...point(u,y,v),w*scale,h*scale,d*scale);
  box(teak,0,5,0,7,4,11);
  for(const s of sides){
    for(let i=-2;i<=2;i++)box(wood,s*3,1.6,i*2,.5,3.2,.5);
    box(teak,0,6,s*8,.62,12,.62);
    for(let j=-3;j<=3;j++)box(j%2?gold:red,j*.9,5,s*5.5,.68,2,.25);
    if(k.detail)for(let j=0;j<6;j++)k.beam(white,point(0,4+j,8.35),point(s*1.1,4.6+j,8.35),.12*scale);
    skin(k,tiles,(u,v)=>point(s*(v+1)*2.2,10+6*u*u-1.6*(v+1),11*u),k.detail?24:10,1);
    skin(k,wood,(u,v)=>point(4.4*u*(1-v)/2,7+(v+1)*2.25,s*(5.5+1.4*(v+1))),1,1);
  }
}


// The deck tapers to road level on both approaches. Keep supports out of the main span.
export function crossing(k,length,width,span,rise,style){
  const n=Math.ceil(length/8),step=length/n;
  const level=x=>1.3+rise*Math.min(1,(length/2-Math.abs(x))/(length/2-span/2));
  for(let i=0;i<n;i++){
    const x=(i+.5)*step-length/2,y=level(x);
    k.box(slate,x,y,0,step+.1,1.5,width);
    k.box(white,x,y+.79,0,step*.55,.08,.23);
    for(const s of sides)k.box(white,x,y+.6,s*width/2,step+.1,2.4,.32);
    if(i%5===2&&Math.abs(x)>span/2+14)k.box(0x9c9992,x,y/2,0,3.4,y,width*.75);
  }
  const deck=rise+2;
  if(style==='arch'){
    for(const s of sides){
      const point=t=>[span*t/2,deck+26*(1-t*t),s*width/2];
      for(let j=-14;j<14;j++){
        const p=point(j/14);
        k.beam(red,p,point((j+1)/14),.85);
        if(j>-14)k.beam(white,[p[0],deck,p[2]],p,.13);
        if(s===1&&j%2===0&&Math.abs(j)<12)k.beam(red,p,[p[0],p[1],-p[2]],.48);
      }
    }
  }
  for(const s of sides){
    const x=s*span/2;
    k.box(0x989893,x,deck/2,0,6,deck,width+4);
    if(style==='arch')continue;
    const palu=style==='palu',bay=style==='bay',height=palu?28:bay?77:61;
    for(const t of sides){
      const z=t*(width/2+1.3),top=bay?z*.76:palu?z:0;
      k.beam(palu?gold:white,[x,deck,z],[x,height,top],palu?1:1.7);
      if(palu)k.beam(gold,[x+2.4,deck,z],[x+2.4,height-3,z],.75);
      for(let j=1;j<=(palu?5:12);j++)for(const dir of sides){
        const run=j*span/(palu?11:25);
        if(run>=length/2-span/2&&dir===s)continue;
        const end=x+dir*run;
        k.beam(bay?gold:white,[x,height-(palu?6:18)+j*1.1,top],[end,level(end)+1,t*width/2],palu?.1:.21);
      }
    }
    if(bay)k.box(red,x,height-4,0,3,3,width);
  }
}
