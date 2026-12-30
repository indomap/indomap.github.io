import * as T from 'three';
import {groundView} from './leaflet-camera.js';
import {mapData} from './leaflet-data.js';
import {landscape,release} from './leaflet-scene.js';

export function createRenderer(canvas,base,initial,report){
  const renderer=new T.WebGLRenderer({canvas,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene=new T.Scene(),camera=new T.OrthographicCamera(),models=new Map();
  const sky=new T.HemisphereLight(0xfff9ef,0xbcd0de),sun=new T.DirectionalLight();
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.bias=-.00035;
  sun.shadow.normalBias=.5;
  scene.add(sky,sun,sun.target);
  let view,options=initial,land,ready=false,loaded=false,disposed=false,dirty=true,frame,timer,last=0;
  let elevation=()=>0,drawn;
  const data=mapData(base,schedule,report);

  function schedule(){
    if(disposed||!view||!ready)return;
    if(!timer)timer=setTimeout(()=>{
      timer=null;
      try{rebuild();}catch(error){report('error',error);}
    },55);
  }
  function rebuild(){
    const state=data.select(view,options);
    const next=landscape(view,state,options);
    if(land)release(land.group);
    land=next;
    drawn=view;
    elevation=state.height;
    scene.add(land.group);
    const wanted=new Set(state.models.map(m=>m.key));
    for(const [key,obj] of models)if(!wanted.has(key)){
      release(obj);models.delete(key);
    }
    for(const m of state.models){
      if(!models.has(m.key)){
        try{
          const object=m.build();
          object.name=m.key;
          object.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true;});
          models.set(m.key,object);
          scene.add(object);
        }catch(error){report('tileerror',error);continue;}
      }
      models.get(m.key).position.set(m.x,state.height(m.x,m.z),m.z);
    }
    const {x,z,width,height}=view,y=state.height(x,z);
    const time=options.time.replace(':',''),hour=Number(time.slice(0,2))+Number(time.slice(2))/60;
    const angle=(hour-6)*Math.PI/12,day=Math.max(0,Math.sin(angle));
    const clear={sun:1,cloud:.6,rain:.38,storm:.16,smog:.48}[options.weather];
    sky.intensity=.48+day*(1.25+clear*.45);
    sky.color.set(day===0?0x829aca:options.weather==='smog'?0xf4d5aa:0xffffff);
    sun.intensity=day*clear*2;
    const reach=Math.max(width,height,500);
    sun.position.set(x+reach*Math.cos(angle),y+reach,z+reach*.55);
    sun.target.position.set(x,y,z);
    Object.assign(sun.shadow.camera,{left:-reach,right:reach,top:reach,bottom:-reach,near:1,far:reach*4});
    sun.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.enabled=sun.castShadow=options.shadows&&day>0&&height<6000;
    position(y);
    draw();
  }
  function position(y){
    const {x,z,width,height,angle}=view;
    const distance=Math.max(10000,height*2);
    camera.position.set(x,y+distance*Math.cos(angle),z+distance*Math.sin(angle));
    camera.rotation.set(angle-Math.PI/2,0,0);
    const top=height*Math.cos(angle)/2;
    Object.assign(camera,{left:-width/2,right:width/2,top,bottom:-top,near:1,far:distance*2});
    camera.updateProjectionMatrix();
  }
  function draw(){
    dirty=true;
    if(!frame)frame=requestAnimationFrame(render);
  }
  function render(now){
    frame=null;
    if(disposed||!land)return;
    if(dirty||now-last>=32){
      for(const tick of land.animate)tick(now/1000);
      renderer.render(scene,camera);
      dirty=false;last=now;
      if(!loaded){loaded=true;report('load');}
    }
    if(!disposed&&land.animate.length)frame=requestAnimationFrame(render);
  }
  data.ready.then(()=>{ready=true;schedule();}).catch(error=>{if(!disposed)report('error',error);});
  return {
    update(input){
      const next=groundView(input);
      if(!next)return;
      if(view?.pixels.x!==input.width||view?.pixels.y!==input.height)renderer.setSize(input.width,input.height,false);
      view={...next,pixels:{x:input.width,y:input.height}};
      position(elevation(view.x,view.z));
      draw();
      // Small pans and tilt changes can use the existing overscan around the scene.
      if(!drawn||drawn.width!==view.width||Math.abs(drawn.height-view.height)>view.height*.01||
         Math.abs(view.x-drawn.x)>view.width*.1||Math.abs(view.z-drawn.z)>view.height*.1)schedule();
    },
    configure(value){options=value;schedule();},
    dispose(){
      disposed=true;
      clearTimeout(timer);cancelAnimationFrame(frame);
      data.dispose();
      if(land)release(land.group);
      for(const obj of models.values())release(obj);
      sun.shadow.dispose();
      renderer.dispose();renderer.forceContextLoss();
    }
  };
}
