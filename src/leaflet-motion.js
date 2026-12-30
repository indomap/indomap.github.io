import {Group,Box3,Vector3} from 'three';
import {createTransit} from './transit.js';
import {jakartaDate,todayMode} from './timetable.js';
import {createFleet} from './models/fleet.js';
import {createPedestrians} from './pedestrians.js';

// Keep compiled timetables and fleet buffers alive across tile arrivals and pans.
export function services(network){
  const group=new Group();
  group.name='scheduled-services';
  let options,ground,clock,start,minutes,radius,x,z,fleet;
  const camera={scale:1,visible:(a,y,b,r)=>Math.abs(a-x)<radius+r&&Math.abs(b-z)<radius+r};
  const panel=createTransit(group,camera,network,{
    infrastructure:false,ground:(a,b)=>ground(a,b),
    enabled:route=>route.mode==='tj'||route.mode==='bus'?options.buses:options.trains
  });
  return {group,network,update(view,settings,height){
    options=settings;ground=height;
    x=view.x;z=view.z;radius=Math.hypot(view.width,view.height)*.55+40;
    camera.height=view.height;
    if(clock!==options.time){
      clock=options.time;
      const [h,m]=clock.split(':').map(Number);
      minutes=h*60+m;start=undefined;
    }
    if(options.buses)fleet??=createFleet(group);
  },tick(seconds){
    start??=seconds;
    panel.setClock((minutes+(seconds-start)/60)%1440,'today',false);
    fleet?.reset();
    panel.update(0,fleet);
    fleet?.commit();
  }};
}

export function walkers(group,view,quality,walks,options,height){
  const {x,z,width,height:h}=view,r=Math.hypot(width,h)*.7;
  const camera={height:h,scale:1,eco:quality.name==='low',
    world:new Box3(new Vector3(x-r,-Infinity,z-r),new Vector3(x+r,Infinity,z+r)),
    visible:(a,y,b,pad)=>Math.abs(a-x)<r+pad&&Math.abs(b-z)<r+pad};
  const update=createPedestrians(group,walks);
  const [hours,minutes]=options.time.split(':').map(Number);
  const day=todayMode(jakartaDate(Date.now(),[]),hours*60+minutes);
  let last;
  return t=>{
    update(camera,last===undefined,Math.min(.1,t-(last??t)),hours+minutes/60,day,options.weather,1,null,height);
    last=t;
  };
}
