import {frame} from './street-actors.js';
import {designs} from './models/dining-designs.js';
import {spatialIndex} from './places.js';
import {CLIP_SIT,PROFILE_CHILD,PROFILE_STUDENT,PROFILE_OFFICE,PROFILE_PKL,PROFILE_WAITER,
  UPPER_CHAT,UPPER_DINE,UPPER_PHONE,UPPER_CARRY_TRAY} from './models/human-rig-bat.js';

const pi=Math.PI;
const off=day=>day==='weekend'||day==='cfd';
const peak=(h,at,span)=>Math.max(0,1-Math.abs(h-at)/span);
const seedAt=(x,z)=>Math.abs(Math.round(x*3+z*7))%700;
// The traffic system supplies a speed multiplier (1 dry, .55 rain, .32 storm).
const demand=(density,wet,eco)=>Math.min(1,density/.15)*(wet<.5 ? .26 : wet<1 ? .6 : 1)*(eco ? .6 : 1);

// Positive flow heads into the building. Lunch and closing time reverse it.
export function footfall(kind,h,day){
  if(kind==='mall'){
    if(h<9||h>=22.5)return {count:0,flow:0};
    return {count:Math.round((off(day)?5:3)+5*Math.max(peak(h,13,3),peak(h,19,3))),
      flow:h<11 ? .75 : h>=20 ? -.85 : 0};
  }
  if(off(day)||h<6||h>=20)return {count:0,flow:0};
  const campus=kind==='campus',lunch=day==='friday'?11.5:12;
  const morning=peak(h,8,2),leave=peak(h,campus?15.5:17.5,2.5);
  const eat=peak(h,lunch,.9),back=peak(h,lunch+1.25,.8);
  return {count:1+Math.round(9*Math.max(morning,leave,.65*eat,.55*back)),
    flow:morning-leave+back-eat};
}

// Separate door lanes pass between the two rows of bollards. Keep identity,
// walking speed and spacing stable when the time slider changes the crowd.
export function entranceWalk(t,i,width,flow,seed){
  const inward=((i*7+seed)%10+.5)/10 < .5+.46*flow;
  const side=inward?-1:1,span=Math.min(14,width*.43),length=span+6;
  const travel=t*(1.15+(seed%5)*.045);
  const distance=(travel+(i*3%10)*length/10+seed)%length;
  const d=inward?length-distance:distance;
  return {x:side*(.56+Math.max(0,d-6)),z:.1+Math.min(d,6),
    turn:d>6?0:inward?pi/2:-pi/2,travel};
}

export function visitorsAtDoor(a,site,t,h,day,density,wet,eco){
  const {kind,w,x,z}=site,{count,flow}=footfall(kind,h,day);
  const seed=seedAt(x,z),total=Math.round(count*demand(density,wet,eco));
  const profile=kind==='office'?PROFILE_OFFICE:kind==='campus'?PROFILE_STUDENT:undefined;
  for(let i=0;i<total;i++){
    const p=entranceWalk(t,i,w,flow,seed);
    a.person(seed+i,p.x,0,p.z,p.turn,p.travel,i%5===3?UPPER_PHONE:0,profile);
  }
}

// This is the back of the queue only. boarding.js owns doors and boarding.
export function waitingCount(bus,h,day,density,eco,boarding=0){
  const rush=off(day)?Math.max(peak(h,12,4),peak(h,18,4))*.55:
    Math.max(peak(h,7.5,2.5),peak(h,17.5,3));
  const load=h<4.5||h>=23.5 ? .06 : .35+.65*rush;
  return Math.round((bus?5:18)*load*demand(density,1,eco)*(1-.8*boarding));
}

export function mealLoad(h,day){
  if(h<6||h>=22)return 0;
  return .15+.85*Math.max(.7*peak(h,7.5,2),peak(h,off(day)?13:12,2),peak(h,19,2.5));
}

function serve(a,form,seed,t,load,office){
  const tent=form==='tent',counter=tent||form==='warung';
  const profile=office?PROFILE_OFFICE:undefined;
  if(counter){
    // Queue at the counter, then walk out to the right of the next customer.
    const front=tent ? .6 : 2.6;
    if(tent)a.person(seed,-2.6,0,-1.68,-pi/2,null,UPPER_CHAT,PROFILE_PKL,undefined,false);
    for(let i=0;i<Math.round(3*load);i++){
      const phase=(t+seed+i*4)%12,step=Math.floor(phase/4)+Math.min(1,phase%4);
      const leaving=phase>=9;
      const x=-1.85+Math.min(1,Math.max(0,phase-9))*1.35;
      const z=front+(leaving?Math.max(0,phase-10)*1.35:(3-step)*.8);
      const walking=leaving||phase%4<1;
      a.person(seed+1+i,x,0,z,leaving?(phase<10?0:-pi/2):pi/2,
        walking?phase:null,walking?0:UPPER_PHONE,profile,undefined,!tent);
    }
    if(!tent)return;
  }
  // Reuse the seats in models/dining.js. No extra tables or standing crowds.
  for(let i=0;i<Math.round(load*4);i++){
    const side=i%2?1:-1;
    const x=tent?1.7+Math.floor(i/2)*1.4:(i<2?2.2:5)+side*.95;
    a.person(seed+5+i,x,0,tent?side*.85:3.6,tent?side*pi/2:side>0?pi:0,null,
      i%2?UPPER_CHAT:UPPER_DINE,profile,CLIP_SIT,false);
  }
  if(!tent&&load>.5){
    const phase=(t+seed)%10,d=Math.min(2.2,phase,10-phase);
    a.person(seed+10,.1,0,1.65+d,phase<2.2?-pi/2:phase>7.8?pi/2:0,
      d<2.2?d:null,phase<5?UPPER_CARRY_TRAY:UPPER_CHAT,PROFILE_WAITER,undefined,false);
  }
}

// School buildings provide the paved yard. Students share the street actor
// budget and disappear during lessons, on holidays and when density is zero.
export function schoolPhase(h,day){
  if(off(day))return;
  const home=day==='friday'?11:13;
  if(h>=6&&h<7.5)return 'arrival';
  if(h>=9.5&&h<10)return 'break';
  if(h>=home&&h<home+1.5)return 'departure';
}

function school(a,kind,seed,t,phase,load){
  const playing=phase==='break',leaving=phase==='departure';
  const profile=kind==='sd'?PROFILE_CHILD:PROFILE_STUDENT;
  const count=Math.round(10*load);
  if(!count)return;
  a.person(seed+15,4.5,0,6,pi,null,UPPER_CHAT,PROFILE_OFFICE);
  for(let i=0;i<count;i++){
    const d=(t*1.23+seed+Math.floor(i/2)*2.48+(i%2)*.32)%12.4;
    if(playing){
      const u=Math.floor(i/2);
      a.person(seed+i,(u-2)*2.5,0,7+(u%2)*3+(i%2)*1.15,
        i%2?pi/2:-pi/2,null,UPPER_CHAT,profile);
    }else{
      const z=1.9+(leaving?d:12.4-d);
      a.person(seed+i,(i%2?1:-1)*(.65+.14*Math.sin(i)),0,z,leaving?-pi/2:pi/2,t*1.23,0,profile,undefined,true,0xfaf7e8);
    }
  }
}

export function neighborhood(rows=[],schools=[],jumps){
  const sites=[];
  for(const [x,n,angle,key,layout] of rows){
    const form=designs[key]?.[5];
    if(layout!==0||!['coffee','steel','house','tent','warung'].includes(form))continue;
    sites.push({x,y:2,z:-n,angle,form,seed:seedAt(x,-n)});
  }
  for(const [x,n,angle,kind] of schools)if(['sd','smp','sma'].includes(kind))
    sites.push({x,y:2,z:-n,angle,kind,seed:seedAt(x,-n)});
  const cells=spatialIndex(sites);
  for(const cell of cells)cell.box.expandByScalar(22);
  for(const [form,id,name,h] of [['warung','foodQueue','Antrean makan siang',12],['coffee','cafe','Makan malam di kafe',19]]){
    const site=sites.filter(s=>s.form===form).sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z))[0];
    if(!site)continue;
    const stall=form==='warung',u=stall?-1.5:3.2,v=stall?3.4:3.6,c=Math.cos(site.angle),s=Math.sin(site.angle);
    jumps.set(id,{name,group:'Kehidupan kota · Simulasi',scene:id,h,
      view:[site.x+c*u+s*v,site.z-s*u+c*v,stall?10:8,site.angle*180/pi+(stall?24:4),stall?21:17,2]});
  }
  return (actors,view,time,h,day,density,wet,blocked)=>{
    const crowd=demand(density,wet,view.eco),load=mealLoad(h,day)*crowd,phase=schoolPhase(h,day);
    if(!crowd||(!phase&&!load)||view.height>260)return;
    let remaining=view.eco?3:8;
    for(const cell of cells){
      if(view.world&&!view.world.intersectsBox(cell.box))continue;
      for(const {x,z,angle,form,kind,seed} of cell.items){
        if(kind ? !phase : (!load||view.height>(view.eco?100:180)))continue;
        if(!view.visible(x,2,z,kind?22:10,false)||blocked(x,z))continue;
        if(kind)school(frame(actors,x,1.23,z,angle),kind,seed,time,phase,crowd);
        else serve(frame(actors,x,1.14,z,angle),form,seed,time,load,!off(day)&&h>=11&&h<14);
        if(!--remaining)return;
      }
    }
  };
}
