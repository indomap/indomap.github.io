import * as THREE from 'three';
import {circle,cupola,minaret,arcade,drum,roof,globe,cone,wood,white,gold,slate,red,green} from './province-kit.js';
export {circle,cupola,minaret,arcade,drum,roof,globe,cone,wood,white,gold,slate,red,green};
export const ink=0x20323b,brick=0xb95736,cream=0xffdf94,glass=0x286272,sides=[-1,1];

export function site(id,name,lon,lat,angle,w,d,h,zoom,draw,pitch=32){
  return {id,name,lon,lat,angle,h,zoom,pitch,draw,outline:[[-w/2,-d/2,w/2,-d/2,w/2,d/2,-w/2,d/2]]};
}

// Double-sided swept surfaces for curved ridges, flared eaves and folded roofs.
export function skin(k,color,point,n=20,m=6){
  const mesh=k.m;
  mesh.c.setHex(color);
  // Separate vertices keep the two normals from cancelling.
  for(const side of sides)for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
    const a=mesh.next,b=a-m-1;
    mesh.vertex(...point(i/n*2-1,side*(j/m*2-1)));
    if(i&&j)mesh.indices.push(a,b,b-1,a,b-1,a-1);
  }
}

export function hall(k,x,z,w,d,y,h,paint,tiles,bays=7){
  k.box(paint,x,y+h/2,z,w,h,d);
  k.box(white,x,y+.3,z,w+1,.6,d+1);
  for(const side of sides)for(let i=0;i<bays;i++){
    const u=x+w*((i+.5)/bays-.5),v=z+side*d/2;
    k.box(ink,u,y+h*.51,v,w/bays*.54,h*.6,.26);
    if(k.detail){
      k.box(white,u,y+h*.51,v,.16,h*.61,.31);
      k.box(white,u,y+h*.69,v,w/bays*.54,.16,.32);
      k.box(white,u,y+h*.84,v,w/bays*.7,.28,.65);
    }
  }
  if(!tiles)return;
  const rise=Math.min(w,d)*.28;
  skin(k,tiles,(u,v)=>[x+u*(w/2+1.4-Math.min(w,d)*.29*(1-Math.abs(v))),y+h+rise*(1-Math.abs(v)),z+v*(d/2+1.5)],1,2);
  for(const s of sides)skin(k,tiles,(u,v)=>[x+s*(w/2+1.4-Math.min(w,d)*.29*(1-v)/2),y+h+rise*(1-v)/2,z+u*(d/2+1.5)*(1+v)/2],1,1);
}

export function stairs(k,x,z,w,h,n){
  for(let i=1;i<=n;i++)k.box(white,x,h*i/n/2,z+(n-i)*.56,w,h*i/n,.59);
}

export function clock(k,y,r,offset,numerals){
  const dial=new THREE.CylinderGeometry(.5,.5,1,36).rotateX(Math.PI/2);
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2,f=k.frame(Math.sin(a)*offset,Math.cos(a)*offset,a);
    for(const [d,c,t] of [[2.15,ink,.25],[2,white,.31]])k.shape(dial,c,Math.sin(a)*offset,y,Math.cos(a)*offset,d*r,d*r,t,a);
    for(let j=0;j<12;j++){
      const t=j*Math.PI/6;
      if(!k.detail||!numerals){
        f(ink,Math.sin(t)*r*.81,y+Math.cos(t)*r*.81,.18,.075*r,.17*r,.09);
        continue;
      }
      // Lay out strokes tangent to the dial, then rotate onto each tower face.
      const point=(u,v)=>{
        const x=r*(Math.sin(t)*v+Math.cos(t)*u);
        return [Math.sin(a)*(offset+.18)+Math.cos(a)*x,
          y+r*(Math.cos(t)*v-Math.sin(t)*u),Math.cos(a)*(offset+.18)-Math.sin(a)*x];
      };
      const word=numerals[j];
      for(let n=0;n<word.length;n++){
        const x=(n-(word.length-1)/2)*.095,c=word[n];
        if(c==='I')k.beam(ink,point(x,.72),point(x,.91),r*.025);
        else for(const s of sides)k.beam(ink,point(x+s*.036,.91),point(c==='X'?x-s*.036:x,.72),r*.024);
      }
    }
    f(ink,0,y+.33*r,.2,.09*r,.7*r,.09);
    f(ink,.23*r,y,.2,.51*r,.1*r,.09);
  }
}

export function gonjong(k,x,z,y,w,d,h,color=ink){
  const p=(u,v)=>[x+u*w/2*(1-.17*Math.abs(v)),y+h*((1-Math.abs(v))**2*(.42+.58*u**4)),z+v*d/2];
  skin(k,color,p,k.detail?24:12,10);
  for(const s of sides){
    for(let i=-5;i<5;i++)k.beam(gold,p(s,i/5),p(s,(i+1)/5),.14);
    k.beam(gold,p(s,0),[x+s*(w/2+.35),y+h+1,z],.18);
  }
}

export function palace(k,w,d,n){
  for(let i=-5;i<=5;i++)for(const s of sides)k.box(wood,i*w/11,1.5,s*d*.42,.7,3,.7);
  hall(k,0,0,w,d,2.5,6,wood,null,13);
  for(const s of sides)for(let i=0;i<26;i++){
    const x=w*((i+.5)/26-.5);
    k.box(i%2?red:gold,x,3.25,s*d/2,w/27,1.2,.3);
    if(k.detail)k.shape(globe,gold,x,3.3,s*(d/2+.2),.72,.72,.2);
  }
  for(let i=0;i<n;i++)gonjong(k,(i-(n-1)/2)*w/n,0,8.45,w/n+7,d+3,10);
  stairs(k,0,d/2+1,5,2.6,10);
}

export function mosque(k,w,d,h,color,count,tower){
  arcade(k,w,d,h,color);
  cupola(k,0,0,h+.6,d*.51,d*.24,color);
  for(const s of sides){
    if(count===3||count===7)cupola(k,s*w*.36,0,h+.5,w*.2,w*.105,color);
    for(const t of sides){
      if(count>=5)cupola(k,s*w*.34,t*d*.34,h+.4,d*.24,d*.12,color);
      if(tower)minaret(k,s*(w/2+5),t*(d/2+5),tower,color,5);
    }
  }
}

export function fort(k,w,d,h,color,star){
  k.box(0x8caa62,0,.24,0,w,.48,d);
  for(const s of sides){
    k.box(color,s*w/2,h/2,0,5,h,d);
    k.box(color,0,h/2,s*d/2,w,h,5);
    for(const t of sides){
      const x=s*w/2,z=t*d/2,r=star?26:18;
      const corner=k.frame(x,z,Math.PI/4);
      corner(color,0,h/2,0,r,h,r);
      corner(0x859957,0,h,0,r-4,.3,r-4);
      if(star)k.box(color,x+s*8,h*.49,z+t*8,r*.7,h*.98,r*.7);
      else k.shape(roof,red,x,h+2,z,12,5,12);
    }
    hall(k,0,s*(d/2-16),w*.64,14,.5,5,white,red,13);
    hall(k,s*(w/2-18),0,16,d*.48,.5,5,white,red,4);
    for(let i=-12;i<=12;i++)k.box(color,i*w/26,h+.6,s*d/2,4,1.2,3);
  }
  k.box(white,0,h*.64,d/2,18,h*1.28,10);
  k.box(ink,0,h*.44,d/2+5,7,h*.88,.3);
  k.shape(roof,red,0,h*1.28+2,d/2,20,4,12);
}

export function temple(k,w,d,n){
  for(let i=0;i<n;i++){
    const a=w-i*1.5,b=d-i*1.5,y=i*1.18;
    k.box(brick,0,y+.6,0,a,1.2,b);
    k.box(0x813824,0,y+.99,0,a+.3,.2,b+.3);
    if(k.detail)for(let j=0;j<4;j++)k.box(0x9c452d,0,y+j*.21,0,a+.06,.05,b+.06);
  }
  for(let i=0;i<n*4;i++)k.box(brick,0,.147*(i+1),d/2+3-i*.44,w*.2,.294*(i+1),.48);
}

export function bridge(k,length,span,height,stayed){
  const color=stayed?0xe2e2d8:0xc32e25,w=stayed?18:22;
  for(let i=0;i<length;i+=10){
    const x=i-length/2+5,y=Math.max(1,12-Math.max(0,Math.abs(x)-span/2-20)*11/(length/2-span/2-25));
    k.box(slate,x,y,0,10.1,1.6,w);
    for(const s of sides){
      k.box(color,x,y,s*w/2,10.1,3,.8);
      k.box(white,x,y+.86,s*4,4,.1,.25);
    }
    if(i%40===0&&Math.abs(x)>span/2+18)k.box(0xb6aca0,x,y/2,0,5,y,w*.76);
  }
  for(const s of sides){
    const x=s*span/2;
    k.box(0x877d70,x,4,0,14,8,w+9);
    for(const t of sides){
      const z=t*(w/2+1);
      if(stayed){
        k.beam(color,[x,6,z*1.4],[x,height,0],2.4);
        for(let i=1;i<=14;i++)for(const side of sides)
          k.beam(white,[x,height-24+i*1.6,0],[x+side*i*span/29,13,t*w/2],.32);
      }else{
        k.box(color,x,height/2,z,7,height,5);
        k.box(white,x,height-5,z,8,1.2,6);
        for(let i=0;i<7;i++)k.box(ink,x,18+i*5,z+t*2.5,3,2,.2);
        k.box(color,0,10,z,span,3,1);
      }
    }
    if(!stayed){
      k.box(color,x,height-2,0,9,5,30);
      k.box(color,x,height-10,0,5,1.5,25);
      for(let i=-2;i<=2;i++)k.box(white,x,height-2,i*4,9.2,2,3);
    }
  }
}
