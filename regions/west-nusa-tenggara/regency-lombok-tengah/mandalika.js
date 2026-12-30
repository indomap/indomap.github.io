import { racing, pit } from './circuit-line.js';
import { pertaminaSign } from '../../../src/models/pgn-sign.js';
import { wordmark } from '../../../src/models/state-companies/kit.js';
import { skin } from '../../sumatra-architecture.js';

// Keep the infield and buildings outside the circuit visible. Join the
// two sides of the closed ribbon at the first sample of the racing line.
function ribbon(line){
  const left=[],right=[];
  for(let i=0;i<line.length;i++){
    const [x,z]=line[i],a=line[i-1]??line[0],b=line[i+1]??line[i];
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
    // Widen the mask on the main straight to include the pits and stands.
    const width=x>=-401&&x<=282&&Math.abs(z+364+.282*(x+70))<3?64:z>700?34:17;
    const dx=width*Math.sin(angle),dz=width*Math.cos(angle);
    left.push(x+dx,z-dz);
    right.unshift(x-dx,z+dz);
  }
  return left.concat(right);
}
export const trackOutline=[ribbon(racing)];

const white=0xf6f4e9,red=0xd41b32,grey=0x667181;

// Share offset vertices between bends, including the join at the hairpin.
function pavement(k,line,half,closed){
  const last=line.length-1;
  const cross=line.map(([x,z],i)=>{
    const a=line[i-1]??line[closed?last-1:0],b=line[i+1]??line[closed?1:last];
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
    return d=>[x-d*Math.sin(angle),z+d*Math.cos(angle)];
  });
  for(let i=1;i<=last;i++){
    const [x,z]=line[i-1],[u,v]=line[i],length=Math.hypot(u-x,v-z);
    const band=(color,lo,hi,y,start=0,end=1,outerEnd=lo)=>{
      const m=k.m,j=m.next;
      m.c.setHex(color);
      // Clear the generic service paths at the tunnel and pit crossings.
      const height=y+.72;
      for(const d of [lo,hi]){
        const [a,b]=cross[i-1](d),[c,e]=cross[i](d===lo?outerEnd:d);
        for(const t of [start,end])m.vertex(a+(c-a)*t,height,b+(e-b)*t);
      }
      m.indices.push(j,j+2,j+1,j+1,j+2,j+3);
    };
    const y=closed?.68:.56;
    band(0x464747,-half,half,y);
    if(k.detail)for(const s of [-1,1]){
      band(white,s*half-.24,s*half+.24,y+.035);
      if(!closed)continue;
      const curb=(color,a,b,h,t0,t1)=>band(color,s>0?a:-b,s>0?b:-a,h,t0,t1);
      curb(0x43b7a5,half,half+3,.49);
      if(length<48){
        const n=Math.max(2,2*Math.round(length/7));
        for(let j=0;j<n;j++)curb(j%2?white:red,half,half+1.65,.61,j/n,(j+1)/n);
      }
    }
    if(!closed)continue;
    const hairpin=i>=94;
    // The gravel trap narrows along both approaches across the lap seam.
    if(hairpin||i===93)band(0x51463f,-49,-10,.29);
    else if(i===92)band(0x51463f,-11,-10,.29,0,1,-49);
    else if(i===1)band(0x51463f,-49,-10,.29,0,1,-23);
    else if(length<42)band(0x655e58,-23,-10,.29);
    if(hairpin){
      // Red and white woven motif on the outer apron of turn 10.
      band(white,-33,-9.6,.41);
      band(red,-31,-12,.46);
      band(white,-28,-15,.5);
      if(!k.detail)continue;
      band(red,-26,-17,.54);
      for(let j=0;j<2;j++){
        const t=j/2;
        band(white,-22.5,-20.5,.58,t+.08,t+.42);
        band(white,j?-26:-22,j?-21:-17,.58,t+.39,t+.48);
      }
    }
  }
}

function hillside(k){
  const x=-308,z=652,yaw=-.64,f=k.frame(x,z,yaw);
  // The shared sign geometry must stay pristine when the renderer drapes a copy.
  const logo=pertaminaSign(54);
  logo.geometry=logo.geometry.clone();
  logo.position.set(x,12,z);
  logo.rotation.y=yaw;
  k.m.group.add(logo);
  for(const y of [8.3,13.4])f(white,0,y,-.4,54,.24,.28);
  for(let i=-4;i<=4;i++){
    const u=i*6.6;
    f(white,u,6.6,-.5,.42,13.2,.5);
    if(k.detail)f(white,u+.8,4,-.5,.18,8,.2);
  }
  for(const [a,b] of [[-274,524],[-252,494]]){
    k.box(0x654639,a,2,b,13,4,13);
    k.box(0x293d41,a,5,b,12,2,12);
    k.box(0x883f2a,a,6.4,b,16,1,16);
  }
  let seed=107;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  for(let i=0;i<(k.detail?490:65);i++){
    const a=-333+random()*128,b=482+random()*178;
    if(b<659-(a+326)*.6&&Math.hypot(a+274,b-524)>13&&Math.hypot(a+252,b-494)>13)
      k.tree(a,b,4+i%6);
  }
}

export function circuit(k){
  pavement(k,racing,8,true);
  pavement(k,pit,4.5,false);
  hillside(k);
  const f=k.frame(-70,-364,.275);
  f(0xb2b4b3,0,.14,-31,470,.26,44);
  f(0xe6ded0,0,6,-46,380,12,24);
  f(0x253746,0,9,-34,378,4,1);
  f(0xe3e5ea,0,13,-46,395,2,30);
  for(let i=-15;i<=15;i++)f(0x50535b,i*12,3,-34,10,6,1);
  for(let i=0;i<9;i++)f(i%3?0xb63b34:0xffffff,0,i+.6,33+i*2,330,1.3,2.1);
  for(let i=-5;i<=5;i++)f(0x777e81,i*32,8,49,1,16,1);
  f(0xf4eee6,0,16,40,337,1,26);
  for(const s of [-1,1])f(0x43454a,90,5,s*11,2,10,2);
  f(0xc53525,90,10,0,3,3,25);
  for(let i=0;i<16;i++)for(let j=0;j<2;j++)f((i+j)%2?white:0x252833,89+j,1.45,i-7.5,1,.08,1);
  for(let i=0;i<20;i++)f(white,76-i*9,1.45,i%2?3:-3,.3,.08,2.8);
}

export function gate(k){
  const f=k.frame(0,0,0);
  f(0xb8b9b7,0,.13,4,32,.26,9);
  for(let i=-16;i<16;i++)for(let j=0;j<9;j++)
    if((i+j)%2===0)f(0x626872,i+.5,.29,j,1,.08,1);
  f(0x59616c,5,3,0,18,6,.85);
  f(0x283340,5,1,.44,18,2,.12);
  wordmark(k,'SIRKUIT',.2,4.45,.55,1.05);
  wordmark(k,'MANDALIKA',1.2,3.2,.55,1.05);
  // Use the actual circuit survey for the raised silhouette.
  const path=racing.map(([x,z])=>[10+x*.006,4.1-z*.005,.75]);
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i];
    k.beam(0x172534,a,b,.32);
    k.beam(white,[a[0],a[1],1.05],[b[0],b[1],1.05],.085);
  }
  for(const x of [-14,-10,-6])f(0x263440,x,1.9,0,.11,3.8,.11);
  f(0x263440,-10,3,0,10,.12,.12);
  wordmark(k,'wonderful',-10,3.65,.13,.86);
  wordmark(k,'indonesia',-10,2.5,.13,1.25);
  for(const [i,color] of [0x1393bb,0x4d6db0,0xb53a77,0x59a944,0xe78624].entries()){
    skin(k,color,(u,v)=>{
      const a=i*1.27+u*1.7,r=.95+.52*u+.13*v;
      return [-5.4+r*Math.cos(a),3+r*Math.sin(a),.24+i*.02];
    },10,1);
  }
}

export function welcome(k){
  for(let i=-10;i<=10;i++){
    const h=3.5+4*Math.min(1,(i+10)/13);
    skin(k,grey,(u,v)=>[i*2.1+u*.63+v*h*.42,.4+(v+1)*h/2,0],1,1);
  }
  for(let x=-18;x<=18;x+=4)k.box(grey,x,1.4,.5,.16,2.8,.18);
  k.box(grey,0,2,.5,39,.18,.2);
  wordmark(k,'WELCOME TO',-9.6,2.5,.85,2.65,0,'#ec2036');
  wordmark(k,'MANDALIKA',10,2.5,.85,2.65);
}
