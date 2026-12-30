import * as T from 'three';
import {profile} from './leaflet-performance.js';
import {weather} from './leaflet-weather.js';
import {groundView} from './leaflet-camera.js';
import {mapData} from './leaflet-data.js';
import {landscape,release} from './leaflet-scene.js';

export function createRenderer(canvas,base,initial,report){
  const renderer=new T.WebGLRenderer({canvas,antialias:true});
  renderer.shadowMap.autoUpdate=false;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(),models=new Map();
  const sky=new T.HemisphereLight(0xfff9ef,0xbcd0de),sun=new T.DirectionalLight();
  const night={value:0},effects=weather(camera,sky);
  scene.add(camera);
  sun.shadow.bias=-.00035;
  sun.shadow.normalBias=.5;
  scene.add(sky,sun,sun.target);
  let view,options=initial,land,ready=false,loaded=false,disposed=false,dirty=true,frame,timer,last=0;
  let elevation=()=>0,drawn,quality,landKey,atmosphere;
  let visible=true;
  const active=()=>visible&&!document.hidden&&!disposed;
  const resume=()=>{
    if(!active()){
      cancelAnimationFrame(frame);clearTimeout(timer);frame=timer=null;
      return;
    }
    schedule();draw();
  };
  const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
    visible=entries.at(-1).isIntersecting;
    resume();
  });
  document.addEventListener('visibilitychange',resume);
  observer?.observe(canvas);
  const data=mapData(base,schedule,report);

  function schedule(){
    if(!active()||!view||!ready)return;
    if(!timer)timer=setTimeout(()=>{
      timer=null;
      try{rebuild();}catch(error){report('error',error);}
    },55);
  }
  function rebuild(){
    const state=data.select(view,options,quality);
    // An incoming landmark, time change or weather change leaves the terrain intact.
    const key=[quality.name,state.terrainKey,!!state.core,!!state.flyovers,!!state.grades,
      options.roads,options.traffic,options.pedestrians,options.buildings,options.trees,options.landmarks,
      ...state.tiles.map(t=>t.id).sort()].join('|');
    if(key!==landKey||outside()){
      const next=landscape(view,state,options,quality,night,land);
      if(land)release(land.group);
      land=next;landKey=key;
      drawn=view;
      scene.add(land.group);
    }
    elevation=state.height;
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
    night.value=1-T.MathUtils.smoothstep(day,.02,.32);
    const lights=land.group.getObjectByName('lamps');
    if(lights){lights.visible=night.value>0;lights.material.opacity=night.value;}
    sky.intensity=.32+day*(1.35+clear*.45);
    sky.color.set(day===0?0x829aca:options.weather==='smog'?0xf4d5aa:0xffffff);
    effects.configure(options.weather,quality);
    atmosphere={smog:.48,rain:.12,storm:.18,cloud:.04}[options.weather]??0;
    scene.fog=atmosphere?new T.Fog(options.weather==='smog'?0xb3a58a:0x8198ac):null;
    sun.intensity=day*clear*2;
    const reach=Math.max(width,height,500);
    sun.position.set(x+reach*Math.cos(angle),y+reach,z+reach*.55);
    sun.target.position.set(x,y,z);
    Object.assign(sun.shadow.camera,{left:-reach,right:reach,top:reach,bottom:-reach,near:1,far:reach*4});
    sun.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.enabled=sun.castShadow=options.shadows&&day>0&&height<6000;
    renderer.shadowMap.needsUpdate=true;
    position(y);
    draw();
  }
  function outside(){
    return !drawn||drawn.width!==view.width||Math.abs(drawn.height-view.height)>view.height*.01||
      Math.abs(view.x-drawn.x)>view.width*.14||Math.abs(view.z-drawn.z)>view.height*.14;
  }
  function resize(){
    const next=profile(options.quality,view.pixels.x);
    if(quality?.shadow!==next.shadow){
      sun.shadow.map?.dispose();sun.shadow.map=null;
      sun.shadow.mapSize.set(next.shadow,next.shadow);
    }
    quality=next;
    const ratio=Math.min(devicePixelRatio,quality.dpr);
    if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio);
    renderer.setSize(view.pixels.x,view.pixels.y,false);
  }
  function position(y){
    const {x,z,width,height,angle}=view;
    const distance=Math.max(10000,height*2);
    if(scene.fog){
      const span=Math.max(500,height);
      scene.fog.near=distance-span;
      scene.fog.far=distance+span*(1/atmosphere-1);
    }
    camera.position.set(x,y+distance*Math.cos(angle),z+distance*Math.sin(angle));
    camera.rotation.set(angle-Math.PI/2,0,0);
    const top=height*Math.cos(angle)/2;
    Object.assign(camera,{left:-width/2,right:width/2,top,bottom:-top,near:1,far:distance*2});
    camera.updateProjectionMatrix();
  }
  function draw(){
    dirty=true;
    if(active()&&!frame)frame=requestAnimationFrame(render);
  }
  function render(now){
    frame=null;
    if(!active()||!land)return;
    if(dirty||now-last>=1000/quality.fps-1){
      for(const tick of land.animate)tick(now/1000);
      land.raining=effects.tick(now/1000);
      renderer.render(scene,camera);
      dirty=false;last=now;
      if(!loaded){loaded=true;report('load');}
    }
    if(active()&&(land.animate.length||land.raining))frame=requestAnimationFrame(render);
  }
  data.ready.then(()=>{ready=true;schedule();}).catch(error=>{if(!disposed)report('error',error);});
  return {
    update(input){
      const next=groundView(input);
      if(!next)return;
      const changed=view?.pixels.x!==input.width||view?.pixels.y!==input.height;
      view={...next,pixels:{x:input.width,y:input.height}};
      if(changed)resize();
      position(elevation(view.x,view.z));
      draw();
      // Small pans and tilt changes can use the existing overscan around the scene.
      if(changed||outside())schedule();
    },
    configure(value){
      options=value;
      if(view&&profile(value.quality,view.pixels.x).name!==quality.name)resize();
      schedule();
    },
    dispose(){
      disposed=true;
      clearTimeout(timer);cancelAnimationFrame(frame);
      observer?.disconnect();
      document.removeEventListener('visibilitychange',resume);
      effects.dispose();
      data.dispose();
      if(land)release(land.group);
      for(const obj of models.values())release(obj);
      sun.shadow.dispose();
      renderer.dispose();renderer.forceContextLoss();
    }
  };
}
