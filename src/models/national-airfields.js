import * as THREE from 'three';
import layouts from './airfields.json' with { type: 'json' };
export { layouts };
import { threshold } from './airfield.js';
import { terminals, passengerHall } from './eastern-terminals.js';
import { mathildaDropOff, mathildaTerminal } from '../../regions/maluku/regency-kepulauan-tanimbar/terminal.js';

const white=0xf8f6eb,yellow=0xf6c641;
function segments(points,visit){
  for(let i=2;i<points.length;i+=2){
    const [x,z,u,v]=points.slice(i-2,i+2);
    const length=Math.hypot(u-x,v-z);
    if(length)visit((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),length);
  }
}

function runway(k,[points,w,labels,soft,lit]){
  segments(points,(x,z,angle,length)=>{
    const box=k.frame(x,z,angle),lamp=k.frame(x,z,angle,true),half=length/2;
    box(soft?0x958663:0x515961,0,.36,0,length,.72,w);
    if(soft)return;
    const scale=Math.min(1,w/42,length/1300);
    for(const side of [-1,1]){
      box(white,0,.77,side*(w/2-.85),length,.06,.55);
      for(let j=-5;j<=5;j++)if(j)
        box(white,side*(half-23*scale),.78,j*w/12,31*scale,.07,w/23);
      if(length>850)for(const sign of [-1,1])
        box(white,side*(half-Math.min(300,length*.2)),.78,sign*w*.26,32*scale,.07,w*.115);
      if(k.detail&&lit){
        for(let i=0;i<=length;i+=55)lamp(0xfff1cf,i-half,.95,side*w/2,1.5,.6,1);
        for(let i=-4;i<=4;i++)lamp(0x53e4a3,side*(half-3),.96,i*w/10,1,.6,1);
      }
      const label=labels[side===1?0:1];
      if(label&&k.detail){
        const scaled=(color,u,y,v,a,b,d)=>box(color,u*scale,.8,v*scale,a*scale,b,d*scale);
        threshold(scaled,label.replace(/^(\d)(?=\D|$)/,'0$1'),half/scale,side);
      }
    }
    const n=Math.floor((half-140*scale)/50);
    for(let i=-n;i<=n;i++)box(white,i*50,.78,0,24,.07,.9);
  });
}

// Clip the roof ribs to every wing of the plan in its longest wall's frame.
function roofRibs(k,p,h){
  let angle=0,longest=0;
  segments([...p,p[0],p[1]],(x,z,a,l)=>{
    if(l>longest){angle=a;longest=l;}
  });
  const c=Math.cos(angle),s=Math.sin(angle),points=[];
  let min=Infinity,max=-Infinity;
  for(let i=0;i<p.length;i+=2){
    const u=p[i]*c-p[i+1]*s;
    min=Math.min(min,u);
    max=Math.max(max,u);
    points.push([u,p[i]*s+p[i+1]*c]);
  }
  const box=k.frame(0,0,angle);
  for(let u=min+4;u<max;u+=8){
    const hits=[];
    for(let i=0,j=points.length-1;i<points.length;j=i++){
      const [a,b]=points[i],[x,z]=points[j];
      if((a>u)!==(x>u))hits.push(b+(z-b)*(u-a)/(x-a));
    }
    hits.sort((a,b)=>a-b);
    for(let i=1;i<hits.length;i+=2){
      const d=hits[i]-hits[i-1]-2;
      if(d>2)box(0xbac2bc,u,h+1.18,(hits[i]+hits[i-1])/2,.55,.4,d);
    }
  }
}


// The concourse footprint includes the wings and gates.
function area(k,[kind,p]){
  const shape=new THREE.Shape();
  shape.moveTo(p[0],-p[1]);
  for(let i=2;i<p.length;i+=2)shape.lineTo(p[i],-p[i+1]);
  const apron=kind==='apron',hangar=kind==='hangar';
  const size=Math.abs(THREE.ShapeUtils.area(shape.getPoints()));
  const h=apron ? .4:hangar?11:size>18000?19:size>3500?13:7;
  const geo=new THREE.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false}).rotateX(-Math.PI/2);
  const floor=(color,y,height)=>k.shape(geo,color,0,y,0,1,height,1);
  if(apron)floor(0xa3a6a2,0,h);
  else{
    floor(hangar?0xc4c9c9:0x36677a,0,h);
    floor(0xdddcd0,h,1);
    if(k.detail)roofRibs(k,p,h);
    if(!hangar)floor(0xe4dfd1,0,h*.23);
    segments([...p,p[0],p[1]],(x,z,a,length)=>{
      const box=k.frame(x,z,a);
      box(white,0,h,0,length+1,.9,2);
      if(!k.detail||length<5)return;
      if(h>12)box(0xc4c8bd,0,h*.54,0,length,.8,1);
      const n=Math.ceil(length/(hangar?10:6));
      for(let i=0;i<n;i++)box(0xe6e3d7,length*(i/n-.5),h/2,0,.55,h,1);
    });
  }
  geo.dispose();
}

// Roof centres in the same local metre grid as the mapped terminal footprints.
// The sections and heights are miniature interpretations of the rooflines.
function roofs(k,code){
  const steel=0xb6c4cc,cream=0xf2eee2;
  function vault(x,z,a,y,w,d,rise,n,color){
    const section=new THREE.Shape();
    section.moveTo(-.5,0);
    section.quadraticCurveTo(0,2,.5,0);
    section.closePath();
    const geo=new THREE.ExtrudeGeometry(section,{depth:1,curveSegments:k.detail?14:6,bevelEnabled:false});
    geo.translate(0,0,-.5);
    const c=Math.cos(a),s=Math.sin(a);
    for(let i=0;i<n;i++){
      const u=((i+.5)/n-.5)*w;
      k.shape(geo,color,x+c*u,y,z-s*u,w/n,rise,d,a);
      if(k.detail)k.shape(geo,cream,x+c*u,y+.25,z-s*u,w/n,rise,1.4,a);
    }
    geo.dispose();
  }
  switch(code){
    case 'KNO':
      vault(974,228,2.355,20,173,128,12,1,steel);
      vault(1033,169,2.355,20,598,48,4,12,cream);
      break;
    case 'UPG':
      vault(-730,123,1.049,20,339,79,8,5,cream);
      vault(-856,62,1.049,20,233,120,11,4,steel);
      break;
    case 'BPN':
      vault(472,-709,.398,20,256,112,9,4,cream);
      break;
    case 'LOP':vault(-523,183,-.672,20,282,82,9,3,steel);break;
    case 'BDJ':vault(-114,-294,-.185,20,318,83,9,5,cream);break;
    case 'PLM':vault(756,-272,-.399,14,242,73,8,3,steel);break;
    case 'BTJ':{
      const dome=new THREE.SphereGeometry(.5,24,10,0,Math.PI*2,0,Math.PI/2);
      for(const u of [-42,0,42]){
        const x=-283+u*Math.cos(1.776)-12,z=780-u*Math.sin(1.776)+2;
        const w=u?25:37;
        k.shape(dome,0x536776,x,14,z,w,w*.85,w);
        k.shape(dome,0xd6b363,x,14+w*.425,z,2,6,2);
      }
      dome.dispose();
      break;
    }
    case 'PDG':{
      // Swept-up ends of the Minangkabau roof ridges.
      const a=-1.139,c=Math.cos(a),s=Math.sin(a);
      for(let j=-3;j<=3;j++){
        const positions=[];
        const at=(t,side)=>[t*24,side===0?8+13*t**4:0,side*(31-7*t*t)];
        for(let i=-8;i<8;i++)for(const side of [-1,1]){
          const t=i/8,u=(i+1)/8;
          const face=[at(t,0),at(u,0),at(u,side),at(t,0),at(u,side),at(t,side)];
          positions.push(...(side>0?face.reverse():face).flat());
        }
        const geo=new THREE.BufferGeometry();
        geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
        k.shape(geo,0x543b36,563+c*j*48,20,-49-s*j*48,1,1,1,a);
        geo.dispose();
      }
      break;
    }
  }
}


// The first edge follows the ridge. Put the sheltered walkway on the airside.
const metal={red:0xa44737,white:0xd5dbda,blue:0x3b77aa,brown:0x76574a};
const gable=new THREE.Shape();
gable.moveTo(-.5,0);
gable.lineTo(0,1);
gable.lineTo(.5,0);
gable.closePath();
const pitched=new THREE.ExtrudeGeometry(gable,{depth:1,bevelEnabled:false})
  .translate(0,0,-.5).rotateY(Math.PI/2);

// Nangapinoh's orange entrance gable, shallow wing roofs and glazed cab.
const cab=new THREE.CylinderGeometry(.5,.45,1,8);
function pinoh(k,kind,x,z,angle){
  const box=k.frame(x,z,angle),orange=0xe15c25;
  if(kind==='tower'){
    box(0xdddacb,0,5.5,0,4,11,4);
    for(const [y,w,h,paint] of [[11,7,.55,orange],[12.6,6.2,2.7,0x386684],[14.1,7.3,.5,orange]])
      k.shape(cab,paint,x,y,z,w,h,w,angle);
    box(white,0,15.4,0,.15,2.3,.15);
    return;
  }
  box(0xe4e1d9,0,3,0,18,6,16);
  for(const side of [-1,1]){
    box(0x35566a,0,2.3,side*8,16,3,.2);
    box(white,0,3.8,side*9.4,21,.24,3);
    for(const u of [-8,-5,5,8])box(white,u,1.9,side*10.5,.2,3.8,.2);
    box(orange,side*2.6,3.2,-8.25,.65,6.4,.7);
    for(let i=0;i<12;i++)box(white,side*(3+i*.58),6+i*.07,0,.62,.32,18);
  }
  k.shape(pitched,orange,x,6,z,18,2.6,6.4,angle+Math.PI/2);
  box(0x304e5e,0,3,-8.25,4.55,6,.25);
  box(white,0,5.3,-8.43,4.6,.36,.14);
}


function pavilion(k,[kind,p,color],field){
  const [a,b,u,v,e,f]=p,x=(a+e)/2,z=(b+f)/2;
  const w=Math.hypot(u-a,v-b),d=Math.hypot(e-u,f-v);
  const angle=Math.atan2(b-v,u-a),box=k.frame(x,z,angle);
  if(field.id==='WIOG')return pinoh(k,kind,x,z,angle);
  const small=kind==='hut',h=small?3.4:w>45?7.6:5.2;
  const rise=Math.min(d*.25,small?2:4);
  const [sx,sz,ex,ez]=field.strips[0][0];
  const front=Math.sign(((sx+ex)/2-x)*Math.sin(angle)+((sz+ez)/2-z)*Math.cos(angle))||1;
  box(small?0xceae82:0xe8e2ce,0,h/2,0,w,h,d);
  k.shape(pitched,metal[color],x,h,z,w+1.6,rise,d+1.8,angle);
  box(white,0,h+rise,0,w+1.7,.2,.3);
  const depth=small?1.4:3.2;
  box(0xb5b7ab,0,.33,front*(d+depth)/2,w,.66,depth);
  box(metal[color],0,h*.84,front*(d+depth)/2,w+.4,.32,depth+.4);
  for(const side of [-1,1]){
    box(0x355c67,0,h*.53,side*d/2,w*.92,h*.39,.24);
    box(white,0,h-.1,side*(d/2+.7),w+1.6,.36,.25);
  }
  if(!k.detail)return;
  const n=Math.max(2,Math.ceil(w/4));
  for(let i=0;i<=n;i++){
    const dx=w*.93*(i/n-.5);
    box(white,dx,h*.42,front*(d/2+depth-.2),.25,h*.84,.25);
    box(white,dx,h*.53,front*(d/2+.15),.23,h*.42,.32);
  }
  box(0x274751,0,h*.39,front*(d/2+.2),Math.min(w*.25,5),h*.66,.28);
  if(!small)box(0x26828b,0,h*.78,front*(d/2+depth+.15),w*.64,.65,.18);
}


function draw(k,field){
  const hall=terminals[field.id];
  if(hall)passengerHall(k,hall);
  for(const a of field.areas){
    if(hall&&a[0]==='terminal')continue;
    if(field.id==='WPAS'&&a[0]==='terminal')mathildaTerminal(k);
    else if(['pavilion','hut','tower'].includes(a[0]))pavilion(k,a,field);
    else area(k,a);
  }
  roofs(k,field.code);
  for(const [p,w,bridge] of field.paths)segments(p,(x,z,a,length)=>{
    const box=k.frame(x,z,a);
    if(bridge){
      box(0xd3dbdb,0,5,0,length+1,3,w);
      box(0x496778,0,5.2,0,length,1,w+.1);
    }else{
      box(0x788185,0,.27,0,length+Math.min(3,w/5),.54,w);
      box(yellow,0,.59,0,length+.3,.06,.55);
    }
  });
  for(const strip of field.strips)runway(k,strip);
}

function inside(p,x,z){
  let hit=false;
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    if((p[i+1]>z)!==(p[j+1]>z)&&x<p[i]+(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1]))hit=!hit;
  }
  return hit;
}

export function addAirfields(add,jumps){
  for(const field of layouts){
    const {id,code,name,x,z,strips,paths,areas}=field;
    let w=0,d=0;
    const lanes=[];
    for(const [p,width,bridge] of [...strips,...paths]){
      if(bridge===true)continue;
      segments(p,(u,v,a,length)=>lanes.push([u,v,Math.cos(a),Math.sin(a),length/2,width/2]));
    }
    for(const p of [...strips,...paths].map(r=>r[0]).concat(areas.map(r=>r[1]))){
      for(let i=0;i<p.length;i+=2){
        w=Math.max(w,Math.abs(p[i])+55);
        d=Math.max(d,Math.abs(p[i+1])+55);
      }
    }
    const key='airport'+id.replaceAll('-','');
    const title='Bandara '+name+' · '+code+(field.icao?'/'+field.icao:'');
    const alias=[code,id,name,...(field.aliases??[])];
    if(field.icao)alias.push(field.icao);
    const site=add(key,title,x,z,0,w,d,44,k=>draw(k,field),'transit');
    site.fixed=true;
    site.contains=(east,south,margin=0)=>{
      const u=east-x,v=south-z;
      if(Math.abs(u)>w||Math.abs(v)>d)return false;
      if(id==='WPAS'&&margin>0&&mathildaDropOff(u,v))return true;
      return lanes.some(([a,b,c,s,l,r])=>Math.abs((u-a)*c-(v-b)*s)<l+margin&&
        Math.abs((u-a)*s+(v-b)*c)<r+margin)||areas.some(([,p])=>inside(p,u,v));
    };
    const hall=terminals[id];
    jumps.set(key,{name:title,group:'Bandara Indonesia',alias,
      view:hall?[x+hall[0],z+hall[1],hall[3]*1.27,hall[2]*180/Math.PI+12,19,9]:
        id==='WPAS'?[...field.focus,68,150,13,7]:
        [...(field.focus??[x,z]),Math.max(300,w*1.55,d*2),20,53,0]});
  }
}
