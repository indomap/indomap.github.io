import test from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {footfall,entranceWalk,mealLoad,schoolPhase,waitingCount,neighborhood} from '../src/city-routines.js';
import {worldActivity} from '../src/city-life.js';
import {passengers} from '../src/boarding.js';
import {parkingActivity,parkingPose} from '../src/parking.js';
import {streetActivity} from '../src/street-activity.js';
import {CLIP_SIT,PROFILE_OFFICE,PROFILE_CHILD} from '../src/models/human-rig-bat.js';

test('commuters enter in the morning and leave for lunch and at closing',()=>{
  for(const [h,sign] of [[8,1],[12,-1],[13.25,1],[17.5,-1]]){
    const {flow,count}=footfall('office',h,'work');
    assert.equal(Math.sign(flow),sign);
    assert.ok(count>1);
  }
  for(const day of ['weekend','cfd']){
    assert.equal(footfall('office',8,day).count,0);
    assert.equal(footfall('campus',15,day).count,0);
    assert.ok(footfall('mall',13,day).count>footfall('mall',13,'work').count);
  }
  assert.equal(footfall('mall',23,'work').count,0);
  for(let t=0;t<30;t+=.1)for(const flow of [-1,1]){
    const {x,z,turn}=entranceWalk(t,3,18,flow,45);
    assert.ok(z>=0&&z<=6.1&&Number.isFinite(turn));
    if(z<5)assert.ok(Math.abs(x)<1);
  }
});

test('school routine stops for lessons, weekends and holidays and ends early on Friday',()=>{
  assert.equal(schoolPhase(6,'work'),'arrival');
  assert.equal(schoolPhase(7.5,'work'),undefined);
  assert.equal(schoolPhase(9.75,'work'),'break');
  assert.equal(schoolPhase(11,'friday'),'departure');
  assert.equal(schoolPhase(13,'friday'),undefined);
  assert.equal(schoolPhase(13,'work'),'departure');
  for(const day of ['cfd','weekend'])for(const h of [6.5,9.5,13])assert.equal(schoolPhase(h,day),undefined);
});

test('students use the existing yard, reverse their direction and yield to events',()=>{
  const draw=neighborhood([],[[10,20,0,'sd',21,15]],new Map());
  function sample(hour,density=1,blocked=false,wet=1){
    const rows=[];
    draw({person:(...args)=>rows.push(args)},{height:25,visible:()=>true},3,hour,'work',density,wet,()=>blocked);
    return rows.filter(row=>row[7]===PROFILE_CHILD);
  }
  const morning=sample(6.5),home=sample(13);
  assert.equal(morning.length,10);
  assert.ok(morning.every(p=>p[4]===Math.PI/2&&p[3]<-5&&p[3]>-19));
  assert.ok(home.length&&home.every(p=>p[4]===-Math.PI/2));
  assert.ok(sample(6.5,1,false,.32).length<morning.length);
  assert.equal(sample(6.5,0).length,0);
  assert.equal(sample(6.5,1,true).length,0);
  assert.equal(sample(23).length,0);
  const students=[];
  draw({person:(...args)=>students.push(args)},{height:175,eco:true,visible:()=>true},3,9.66,'work',.15,1,()=>false);
  assert.ok(students.some(p=>p[7]===PROFILE_CHILD&&p[5]===null));
  assert.ok(students.length<morning.length);

});

test('customers use freestanding tables, not mall labels, signs or shophouses',()=>{
  const jumps=new Map(),rows=[[0,0,0,'pizza',0],[10,0,0,'sate',0],...[1,2,3].map(form=>[100,0,0,'pizza',form])];
  const draw=neighborhood(rows,[],jumps),people=[];
  const actors={person:(...args)=>people.push(args)};
  const view={height:30,visible:()=>true};
  for(const name of ['foodQueue','cafe'])assert.ok(jumps.get(name).view.every(Number.isFinite));
  draw(actors,view,10,12,'work',1,1,()=>false);
  assert.equal(people.filter(p=>p[8]===CLIP_SIT&&p[7]===PROFILE_OFFICE).length,4);
  assert.ok(people.every(p=>p[1]<20));
  assert.ok(mealLoad(13,'weekend')>mealLoad(13,'work'));
  people.length=0;
  draw(actors,view,10,23,'work',1,1,()=>false);
  draw(actors,view,10,12,'work',1,1,()=>true);
  draw(actors,{...view,height:500},10,12,'work',1,1,()=>false);
  assert.equal(people.length,0);
});

test('only the served platform empties after boarding, then refills or resets on a clock jump',()=>{
  assert.ok(waitingCount(true,7.5,'work',1,false)>waitingCount(true,12,'work',1,false));
  assert.equal(waitingCount(false,7.5,'work',0,false),0);
  const jumps=new Map(),world=new Group(),stop={anchor:{x:0,n:0,dx:1,dn:0,y:3},routes:[{mode:'mrt'}]};
  const scene=streetActivity(world,{lots:[],signals:[],jpo:[],life:[]},{stops:{a:stop}},jumps);
  const view={height:25,scale:1,visible:(x,y,z)=>Math.hypot(x,z)<40};
  const run={route:{mode:'mrt'},call:{arrive:40,depart:60},atTime:59,stopped:true};
  function sample(dt,angle,h=7.5){
    scene.begin(view,{draw(){}},dt,0,1,{x:0,z:0},null,null,h*3600,1,'work');
    const actors=scene.actors,original=actors.person,counts=[0,0];
    if(angle!==undefined)passengers(actors,run,stop,0,3,0,angle,0);
    actors.person=(id,x,y,z)=>counts[z>0?1:0]++;
    scene.end();actors.person=original;
    return counts;
  }
  assert.deepEqual(sample(.1),[18,18]);
  assert.deepEqual(sample(.1,0),[4,18]);
  assert.deepEqual(sample(12),[18,18]);
  assert.deepEqual(sample(.1,Math.PI),[18,4]);
  assert.deepEqual(sample(.1,undefined,17.5),[18,18]);
  for(const id of ['officeIn','officeOut','campusOut','mallVisit'])assert.ok(jumps.get(id).view.every(Number.isFinite));
});

test('parking selects a free bay and never doubles the holiday vehicles',()=>{
  const draw=parkingActivity([[0,0,0,'rest']]);
  const sample=(hour,full=false)=>{
    const cars=[];
    draw({vehicle:(type,x)=>cars.push(x)},{height:50,visible:()=>true},14,1,{x:0,z:0},null,hour,full);
    return cars;
  };
  assert.deepEqual(sample(8),[1.3,21.7]);
  assert.deepEqual(sample(12),[1.3,21.7,11.5]);
  assert.deepEqual(sample(12,true),[]);
  for(const t of [11,20,26,36]){
    const a=parkingPose('restNear',t-.001),b=parkingPose('restNear',t+.001);
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<.02&&Math.cos(a.angle-b.angle)>.98);
  }
});

test('Live keeps seasonal events and markets ahead of the new visits',()=>{
  assert.equal(worldActivity(12,[{id:'newyear',started:true,view:[]}],'work'),'event-newyear');
  assert.equal(worldActivity(8,[],'work'),'morningMarket');
  assert.equal(worldActivity(12,[],'work'),'foodQueue');
  assert.equal(worldActivity(12,[],'weekend'),'mallVisit');
  assert.equal(worldActivity(15.5,[],'work'),'campusOut');
  assert.equal(worldActivity(17,[],'work'),'officeOut');
  assert.equal(worldActivity(19,[],'work'),'nightMarket');
});
