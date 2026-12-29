import * as THREE from 'three';
import { at, sign } from '../../../src/models/bsd-landmarks.js';
import { grow, mass } from '../../../src/models/state-companies/kit.js';
import { facet, row, spot, wall } from '../../../src/models/area/bogor.js';

export function plans(){
  return {
    alunPati:[465364.9,63257.4,1.3999,133,79.6,8,[[47.7,39.8,54.9,39,64.4,31.2,66.5,24.4,65.2,-23.9,59.9,-34.1,48.2,-38.1,-50.3,-39.8,-62.8,-35.6,-66.5,-29.2,-64.6,21.7,-56.6,34.3,-43.2,38.8]]],
    patiMasjid:[465272,63279.6,1.0937,39.4,43.7,20,[[19.7,20,17.6,-15.8,16.1,-21.9,-19.7,-20.5,-16.8,21.9]]],
    patiMenara:[465306,63255.5,1.0937,6.4,6.4,40,[[-3.2,-3.2,3.2,-3.2,3.2,3.2,-3.2,3.2]]]
  };
}

export function rows({ plans, group, pi, white, stone, dark, glass, wood, silver, half, octa, puff, rock, egg, tier, mustaka, flag }){
  // Pati: lettered plaza and green field, the pleated dome and minaret of Baitunnur behind.
  function turned(k,s){
    const F=k.frame(s.x,s.z,s.yaw),go=(x,z)=>at(s,x,z);
    const m=Object.create(k.m,{vertex:{value:(x,y,z,...r)=>{const [a,b]=go(x,z);k.m.vertex(a,y,b,...r);}}});
    return {...k,m,box:F,frame:(x,z,yaw=0)=>k.frame(...go(x,z),yaw+s.yaw),shape:(g,c,x,y,z,w,h,d,yaw=0)=>{const [a,b]=go(x,z);k.shape(g,c,a,y,b,w,h,d,yaw+s.yaw);},
      beam:(c,a,b,r)=>{const [p,q]=[a,b].map(v=>{const [x,z]=go(v[0],v[2]);return [x,v[1],z];});k.beam(c,p,q,r);}};
  }

  function pati(k,p){
    const {box,shape}=k,slate=0x6d7276,sand=0xd6c5a5,flat=(path,y0,y1,color,wall=color)=>mass(k,path,y0,y1,{style:'plain',wall,roof:color,parapet:0}),V=l=>l.map(q=>new THREE.Vector2(...q));
    const strip=(l,w,y,c)=>{for(let i=1;i<l.length;i++){const [a,b]=[l[i-1],l[i]];facet(k,c,[[a[0],y,a[1]-w/2],[b[0],y,b[1]-w/2],[b[0],y,b[1]+w/2],[a[0],y,a[1]+w/2]]);}};
    flat(p.path,0,.35,sand,0x8f8a80);flat(grow(p.path,-4),.35,.5,0x86a05a);
    const field=V([[-45,-20],[-39,-27],[34,-27],[41,-21],[41,16],[35,22],[-39,22],[-45,16]]);
    flat(grow(field,2.4),.5,.66,0xa8614d);flat(field,.66,.82,0x6fa248);
    // Eastern plaza: grey and sand zigzags before the curved row of letters.
    flat(V([[-20,24.8],[30,24.8],[30,37.2],[-20,35.6]]),.5,.7,sand);
    for(let j=0;j<4;j++)strip(Array.from({length:21},(_,i)=>[-19+i*2.4,27.2+j*2.3+(i%2?.55:-.55)]),1,.88,j%2?0x9a8f7f:slate);
    for(let i=0;i<8;i++){
      const u=5.8+(i-3.5)*2.15,v=31.2+((i-3.5)/3.5)**2*1.3,f=k.frame(u,v,(3.5-i)*.045);
      f(white,0,.95,.2,2.2,.3,2.2);for(let j=0;j<(k.detail?6:1);j++)f(k.detail?[0xb5613a,0xe0b45a,0x5a6a58][(i+j)%3]:0xb5813f,k.detail?-.9+j*.36:0,1.2,.1,k.detail?.34:2.1,.5,1.7);
    }
    for(const [w,u,a,o] of [['ALUN-',.2,.12,.6],['ALUN',6.3,0,.05],['PATI',12.1,-.12,.6]])for(let j=0;j<4;j++)
      sign(k,{x:u,z:31+o,yaw:a},w,2.6,1.95,j===3?'#e9edf0':'#8d9499',j*.14);
    if(!k.detail)box(0xd8dcdf,5.8,2.6,31.2,15.6,2,.4);
    for(const u of [-5.5,17]){
      box(sand,u,1,32,4.4,.7,4);box(0x5f8a3f,u,1.4,32,3.9,.2,3.5);box(wood,u,2.2,32,.3,1.8,.3);
      for(const [a,y,b,s] of [[0,3.9,0,2.2],[-.9,3,.3,1.6],[.9,3.1,-.3,1.7]])shape(puff,0x3d6b38,u+a,y,32+b,s,s*.7,s);
    }
    // Northern stage with its flagpole.
    flat(V([[42,-10],[60,-14],[60,20],[42,15]]),.5,.72,0xdccdb2);
    flat(V(Array.from({length:13},(_,i)=>[41-7.5*Math.sin(i*pi/12),4.5-7.5*Math.cos(i*pi/12)])),.82,1.05,0xd9b9a2);
    for(let i=0;i<5;i++)strip([[44+i*3,-2],[45.5+i*3,4],[44+i*3,10]],1,.9,0x9b8e7a);
    flag(k,37,4.5,13,.8);
    const tree=(u,v,h)=>{box(0x6b5139,u,h*.22,v,.6,h*.44,.6);shape(k.detail?puff:rock,(u*7+v|0)%2?0x477a3f:0x5c8c46,u,h*.62,v,h*.9,h*.62,h*.9);if(k.detail)shape(puff,0x6f9b4c,u+h*.2,h*.76,v+h*.1,h*.5,h*.4,h*.5);};
    for(const [x,z] of [[465349,63201],[465401,63207],[465399,63222],[465398,63236],[465387,63279],[465385,63292],[465337,63256],[465341,63238],[465343,63222],[465332,63281],[465326,63300],[465328,63313],[465346,63307],[465360,63309],[465378,63315],[465387,63307]]){const q=spot(p,x,z);tree(q.x,q.z,10+Math.abs(Math.sin(x+z))*3);}
    for(const [u,v,h] of [[-3,25.5,5],[3.5,25,7.4],[8,25.7,5.6],[12.5,25,7],[17,25.6,6.4]])tree(u,v,h);
    for(const u of [-41,37]){box(0xb9bec1,u,8,-30,.3,15.4,.3);box(0xdfe3e4,u,15.6,-29.7,2.4,.9,.4);}
    mosque(k,p);
  }

  function mosque(k,p){
    const [x,z,a]=plans.patiMasjid,m=turned(k,spot(p,x,z,a)),{box,shape}=m,red=0x9d463a,green=0x3a5147;
    box(stone,-.6,.3,0,38,.6,40);box(white,0,4.4,0,26,8.2,26);
    for(let i=0;i<4;i++){
      const f=wall(13*Math.sin(i*pi/2),13*Math.cos(i*pi/2),i*pi/2,25);
      row(m,f,7,.8,2.3,3.2,{color:dark,trim:0xffffff});row(m,f,k.detail?12:6,5.2,1.3,1.9,{color:glass,trim:0xffffff});
    }
    // Concrete lattice that shades the terrace all round.
    for(const s of [-1,1]){
      box(white,-.6,4.9,s*20,38,.5,.6);box(white,-.6+s*18.6,4.9,0,.6,.5,40);
      for(let i=0;i<=6;i++){const u=-18.6+i*6;box(white,u,4.9,s*16.6,.4,.42,7);box(white,u,2.6,s*20,.45,4.4,.45);}
      for(let i=0;i<=6;i++){const v=-19.5+i*6.5;box(white,-.6+s*15.8,4.9,v,5.4,.42,.4);box(white,-.6+s*18.6,2.6,v,.45,4.4,.45);}
      box(white,-.6,4.9,s*16.4,38,.4,.4);
    }
    box(white,0,8.7,0,29,.6,29);tier(m,0,0,29.5,29.5,9.1,16.6,16.6,13.4,red,white);box(white,0,13.7,0,16.4,.7,16.4);
    // Dome of deep pleats, like a folded parasol.
    const n=k.detail?16:10,line=[[6.6,14],[7.2,15.6],[7,17.4],[5.9,19.2],[3.9,20.6],[1.2,21.4]],q=(r,y,i)=>{const w=r*(i%2?1.04:.86),t=i*pi/n;return [w*Math.sin(t),y,w*Math.cos(t)];};
    for(let j=1;j<line.length;j++)for(let i=0;i<2*n;i++)facet(m,i%2?green:0x4c6659,[q(...line[j-1],i),q(...line[j-1],i+1),q(...line[j],i+1),q(...line[j],i)],[Math.sin((i+.5)*pi/n),.4,Math.cos((i+.5)*pi/n)]);
    shape(half,green,0,21.2,0,2.6,1.2,2.6);mustaka(m,0,22,0,1.2,2.8,silver);
    // Minaret: grooved shaft, ribbed middle, flared gallery, green dome.
    const [mx,mz,ma]=plans.patiMenara,t=turned(k,spot(p,mx,mz,ma)),g=0xd9dbd6;
    t.box(stone,0,.4,0,6,.8,6);t.shape(octa,g,0,9,0,4.4,16.6,4.4);t.shape(octa,dark,0,17.4,0,5,.8,5);t.shape(octa,0xa89a88,0,21.6,0,3.7,7.8,3.7);
    for(let i=0;i<8;i++){
      const w=i*pi/4,f=t.frame(2.05*Math.sin(w),2.05*Math.cos(w),w),e=t.frame(1.75*Math.sin(w),1.75*Math.cos(w),w);
      f(0x4b545a,0,5,.02,.5,7,.14);f(0x4b545a,0,13.4,.02,.5,5.6,.14);e(0xe4ded0,0,21.6,.02,.35,7.6,.14);
      t.frame(2.2*Math.sin(w),2.2*Math.cos(w),w)(0x4c6a5c,0,28.1,0,.4,3.2,.7);
    }
    for(const [y,h,w,c] of [[25.8,.6,4.2,g],[26.3,.5,5,g],[28.1,3.2,3.6,g],[29.9,.5,5.8,g],[30.5,.7,6.2,0x4c6a5c],[32.6,3.6,2.9,g],[34.5,.4,3.9,g]])t.shape(octa,c,0,y,0,w,h,w);
    t.shape(egg,0x3c8a4d,0,34.7,0,3.4,3.2,3.4);mustaka(t,0,37.7,0,.8,1.9);
  }

  return [
    {group,id:'alunPati',name:'Alun-Alun Pati',alias:['Simpang Lima Pati','Masjid Agung Baitunnur Pati'],kind:'landmark',h:40,parts:['patiMasjid','patiMenara'],pad:6,draw:pati,view:{zoom:135,bearing:84,pitch:23}}
  ];
}
