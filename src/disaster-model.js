// All distances are in scene metres. Time, run-up and damage are illustrative.
export function advance(s,dt,rain,wind){
  if(s.paused)return;
  const delta=Math.min(dt,.15)*s.speed;
  s.time+=delta;
  const rate=s.kind==='flood'&&rain?1.65:s.kind==='fire'?(rain ? .52 : 1)*(.85+.15*wind):1;
  s.progress=Math.min(1,s.progress+delta*rate/24);
  s.wind=wind;
}

export function water(s,x,z){
  const d=Math.hypot(x,z)/s.radius;
  if(d>=1)return -10;
  const rim=Math.min(1,(1-d)*12);
  if(s.kind==='flood')return (.25+9*s.progress*s.power)*rim;
  const behind=(s.progress*2.4-1)*s.radius-(x*s.dx+z*s.dz);
  const u=behind/s.radius;
  if(u<-.22)return -10;
  return s.power*rim*(19*Math.exp(-150*u*u)+(u>0?6*Math.exp(-u*1.7):0))-.3;
}

export function blocked(s,x,z,y,elevation){
  const a=x-s.x,b=z-s.z,d=Math.hypot(a,b);
  if(d>=s.radius)return false;
  if(s.kind==='wave'||s.kind==='flood')return water(s,a,b)>elevation(x,z)-elevation(s.x,s.z)+y+.35;
  if(y>3)return false;
  if(s.kind==='fire')return s.fires.some(f=>Math.hypot(x-f.x,z-f.z)<f.width+9);
  return d<s.radius*Math.min(.72,s.progress*2)*s.power;
}

// Keep each runner on their own walkway, with no edits to the normal animation clock.
export function escape(s,p,pose,r){
  if(r.sample)return false;
  let run=s.runners.get(p);
  if(!run){
    const x=pose.x-s.x,z=pose.z-s.z;
    if(x*x+z*z>(s.radius+55)**2)return false;
    const direction=s.kind==='wave'?s.dx*r.dx+s.dz*r.dz:x*r.dx+z*r.dz;
    const along=(pose.x-r.x)*r.dx+(pose.z-r.z)*r.dz;
    run={x:pose.x,z:pose.z,dir:direction<0?-1:1,limit:Math.max(0,direction<0?along:r.length-along),at:s.time};
    s.runners.set(p,run);
  }
  const travel=(s.time-run.at)*3.4;
  pose.dx=r.dx*run.dir;pose.dz=r.dz*run.dir;
  pose.x=run.x+pose.dx*Math.min(travel,run.limit);
  pose.z=run.z+pose.dz*Math.min(travel,run.limit);
  return travel<run.limit;
}

export function nearbyRoofs(s,buildings,tiles){
  const list=[];
  function add(x,z,h,width){
    const d=Math.hypot(x-s.x,z-s.z);
    if(d<s.radius&&h>1)list.push({x,z,h,width:Math.min(16,Math.max(4,width*.45)),d});
  }
  for(const b of buildings){
    const p=b.rings[0];
    if(Math.abs(p[0]-s.x)>s.radius+100||Math.abs(-p[1]-s.z)>s.radius+100)continue;
    let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
    for(let i=0;i<p.length;i+=2){
      left=Math.min(left,p[i]);right=Math.max(right,p[i]);
      top=Math.min(top,p[i+1]);bottom=Math.max(bottom,p[i+1]);
    }
    add((left+right)/2,-(top+bottom)/2,b.h,Math.min(right-left,bottom-top));
  }
  for(const {x,y,blocks:b} of tiles)for(let j=0;j<b.length;j+=6)
    add(x+b[j]/2,-y-b[j+1]/2,b[j+5]/10,Math.min(b[j+2],b[j+3])/4);
  return list.sort((a,b)=>a.d-b.d).slice(0,32);
}

// Pick a nearby approach aligned with a visible ground-level street.
export function approach(paths,fire){
  let best=Infinity,road;
  for(const {p,first,last,heights} of paths){
    if(heights)continue;
    for(let j=first*2;j<last*2;j+=2){
      const dx=p[j+2]-p[j],dz=p[j+1]-p[j+3],len=Math.hypot(dx,dz);
      if(len<10)continue;
      const u=dx/len,v=dz/len;
      const along=Math.min(len,Math.max(0,(fire.x-p[j])*u+(fire.z+p[j+1])*v));
      const x=p[j]+u*along,z=-p[j+1]+v*along;
      const d=Math.hypot(x-fire.x,z-fire.z);
      if(d<best&&d<110){
        const sign=along>len/2?1:-1;
        best=d;road={x,z,u:u*sign,v:v*sign,length:Math.min(85,Math.max(along,len-along)-4)};
      }
    }
  }
  return road;
}
