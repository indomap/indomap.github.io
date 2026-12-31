import {services} from './leaflet-motion.js';
import {loadGround,gridTexture,gridFrame} from './diorama-ground.js';
import {G} from './shaders.js';
import {masonryTextures} from './materials/architecture.js';
import {treeLibrary} from './diorama-trees.js';
import {nightAt,skyColors,sunlight} from './diorama-light.js';
import {midnightOf,sunAt,moonAt,sunTimes,skyHour} from './sky.js';
import {KX,KY,LAT0,LON0} from './jakpus.js';
import * as T from 'three';
import {profile} from './leaflet-performance.js';
import {weather} from './leaflet-weather.js';
import {groundView,positionCamera} from './leaflet-camera.js';
import {mapData} from './leaflet-data.js';
import {landscape,release} from './leaflet-scene.js';

export function createRenderer(canvas,base,initial,report){
  const renderer=new T.WebGLRenderer({canvas,antialias:true});
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  const masonry=masonryTextures(renderer);
  const uniforms=T.UniformsUtils.clone(Object.fromEntries(Object.entries(G).filter(([k])=>!(k in masonry))));
  let trees,terrain,motion;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(),models=new Map();
  const sky=new T.HemisphereLight(0xfff9ef,0xbcd0de),sun=new T.DirectionalLight();
  const night=uniforms.uNight,effects=weather(camera,sky);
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
    const network=(options.trains||options.buses)&&state.rail?.network;
    if(motion&&motion.network!==network){release(motion.group);motion=null;}
    if(network){
      if(!motion){motion=services(network);scene.add(motion.group);}
      motion.update(view,options,state.height);
    }
    // An incoming landmark, time change or weather change leaves the terrain intact.
    const key=[quality.name,state.terrainKey,state.coverageKey,!!state.core,!!state.rail,!!state.flyovers,!!state.grades,!!state.flow,
      options.roads,options.traffic,options.streetFurniture,!!state.furniture,!!state.walks,
      options.pedestrians&&options.time,options.pedestrians&&options.weather,options.pedestrians,options.buildings,options.trees,options.landmarks,
      ...state.models.filter(m=>m.site).map(m=>m.key),...state.tiles.map(t=>t.id).sort()].join('|');
    if(key!==landKey||outside()){
      if(options.trees&&view.height<3800)trees??=treeLibrary(renderer);
      if(view.height<2200&&quality.name!=='low'){
        terrain??={tex:loadGround(Promise.resolve(),base,draw),grids:new Map()};
        const grid=state.overview[Math.hypot(view.x,view.z)<120000?1:0];
        if(!terrain.grids.has(grid))terrain.grids.set(grid,{
          uMetro:{value:gridTexture(grid)},uMetroXf:{value:gridFrame(grid)}
        });
        terrain.grid=terrain.grids.get(grid);
      }
      const next=landscape(view,state,options,quality,night,land,trees,terrain);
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
    const lat=LAT0-z/KY,lon=LON0+x/KX,start=midnightOf(Date.now()),now=start+hour*3600000;
    const painted=skyHour(hour*60,sunTimes(start,lat,lon));
    const cloud={sun:0,cloud:.6,rain:.85,storm:1,smog:0}[options.weather],haze=options.weather==='smog'?.85:0;
    night.value=nightAt(painted);
    const day=1-night.value,reach=Math.max(width,height,300);
    renderer.toneMappingExposure=1.18+night.value*1.55;
    uniforms.uHour.value=hour;
    uniforms.uWet.value=Number(['rain','storm'].includes(options.weather));
    uniforms.uFine.value=Number(['high','ultra'].includes(quality.name));
    skyColors(uniforms,painted,day,night.value,cloud,haze);
    sunlight(uniforms,sun,sky,new T.Vector3(x,y,z),reach*2,sunAt(now,lat,lon),moonAt(now,lat,lon),day,cloud,haze);
    const lights=land.group.getObjectByName('lamps');
    if(lights){lights.visible=options.lighting&&night.value>0;lights.material.opacity=night.value;}
    effects.configure(options.weather,quality);
    atmosphere={smog:.48,rain:.12,storm:.18,cloud:.04}[options.weather]??0;
    scene.fog=atmosphere?new T.Fog(options.weather==='smog'?0xb3a58a:0x8198ac):null;
    Object.assign(sun.shadow.camera,{left:-reach,right:reach,top:reach,bottom:-reach,near:1,far:reach*4});
    sun.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.enabled=sun.castShadow=options.shadows&&day>0&&height<6000;
    renderer.shadowMap.needsUpdate=true;
    position(y);
    draw();
  }
  function outside(){
    return !drawn||(!drawn.bearing&&view.bearing)||drawn.width!==view.width||Math.abs(drawn.height-view.height)>view.height*.01||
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
    const {height}=view;
    const distance=positionCamera(camera,view,y);
    if(scene.fog){
      const span=Math.max(500,height);
      scene.fog.near=distance-span;
      scene.fog.far=distance+span*(1/atmosphere-1);
    }
  }
  function draw(){
    dirty=true;
    if(active()&&!frame)frame=requestAnimationFrame(render);
  }
  function render(now){
    frame=null;
    if(!active()||!land)return;
    if(dirty||now-last>=1000/quality.fps-1){
      motion?.tick(now/1000);
      for(const tick of land.animate)tick(now/1000);
      land.raining=effects.tick(now/1000);
      // Compiled diorama shaders retain G's uniform objects. Bind this map's
      // values on every draw, including frames shared with another Leaflet map.
      uniforms.uTime.value=now/1000;
      for(const key in uniforms)G[key].value=uniforms[key].value;
      for(const key in masonry)(G[key]??={}).value=masonry[key].value;
      if(!options.lighting)G.uNight.value=0;
      renderer.render(scene,camera);
      dirty=false;last=now;
      if(!loaded){loaded=true;report('load');}
    }
    if(active()&&(motion||land.animate.length||land.raining))frame=requestAnimationFrame(render);
  }
  data.ready.then(()=>{if(!disposed){ready=true;report('progress',3);schedule();}}).catch(error=>{if(!disposed)report('error',error);});
  return {
    update(input){
      const next=groundView(input,true);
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
      if(motion)release(motion.group);
      if(land)release(land.group);
      for(const obj of models.values())release(obj);
      for(const slot of Object.values(masonry))slot.value.dispose();
      trees?.dispose();
      if(terrain){
        for(const slot of Object.values(terrain.tex))slot.value.dispose();
        for(const grid of terrain.grids.values())grid.uMetro.value.dispose();
      }
      sun.shadow.dispose();
      renderer.dispose();renderer.forceContextLoss();
    }
  };
}
