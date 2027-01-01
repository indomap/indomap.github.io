import {services} from './leaflet-motion.js';
import {adaptiveQuality} from './performance.js';
import {loadGround,gridTexture,gridFrame} from './diorama-ground.js';
import {G} from './shaders.js';
import {masonryTextures} from './materials/architecture.js';
import {treeLibrary} from './diorama-trees.js';
import {nightAt,skyColors,sunlight} from './diorama-light.js';
import {midnightOf,sunAt,moonAt,sunTimes,skyHour} from './sky.js';
import {KX,KY,LAT0,LON0} from './jakpus.js';
import * as T from 'three';
import {canReuseGround,interactionRatio,profile} from './leaflet-performance.js';
import {weather} from './leaflet-weather.js';
import {groundView,positionCamera} from './leaflet-camera.js';
import {mapData} from './leaflet-data.js';
import {landscape,release} from './leaflet-scene.js';
import {pickedBuilding,buildingInfo,infoLines} from './building-info.js';

export function createRenderer(canvas,base,initial,report){
  const renderer=new T.WebGLRenderer({canvas,antialias:true});
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  const masonry=masonryTextures(renderer);
  const uniforms=T.UniformsUtils.clone(Object.fromEntries(Object.entries(G).filter(([k])=>!(k in masonry))));
  let trees,terrain,motion;
  const scene=new T.Scene(),models=new Map();
  let camera=new T.OrthographicCamera();
  const sky=new T.HemisphereLight(0xfff9ef,0xbcd0de),sun=new T.DirectionalLight();
  const night=uniforms.uNight;
  let effects=weather(camera,sky),skyKey,settle,moving=false,deferred=false,lastActors=-Infinity;
  const strip=document.createElement('canvas');
  strip.width=2;strip.height=128;
  const background=new T.CanvasTexture(strip);
  background.colorSpace=T.SRGBColorSpace;
  scene.add(camera);
  sun.shadow.bias=-.00035;
  sun.shadow.normalBias=.5;
  scene.add(sky,sun,sun.target);
  let view,options=initial,land,ready=false,loaded=false,disposed=false,dirty=true,frame,timer,last=0;
  let elevation=()=>0,drawn,quality,landKey,atmosphere;
  const adapt=adaptiveQuality(.73);
  let scale=1;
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
      if(moving&&land&&canReuseGround(drawn,view)){
        deferred=true;
        return;
      }
      deferred=false;
      try{rebuild();}catch(error){report('error',error);}
    },moving?120:55);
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
    scene.fog=atmosphere||view.fov?new T.Fog(options.weather==='smog'?0xb3a58a:0x8198ac):null;
    Object.assign(sun.shadow.camera,{left:-reach,right:reach,top:reach,bottom:-reach,near:1,far:reach*4});
    sun.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.enabled=sun.castShadow=options.shadows&&day>0&&height<6000;
    renderer.shadowMap.needsUpdate=true;
    position(y);
    draw();
  }
  function outside(){
    return !drawn||!!drawn.fov!==!!view.fov||(!view.fov&&!drawn.bearing&&view.bearing)||drawn.width!==view.width||Math.abs(drawn.height-view.height)>view.height*.01||
      Math.abs(view.x-drawn.x)>view.width*.14||Math.abs(view.z-drawn.z)>view.height*.14;
  }
  function resize(){
    const next=profile(options.quality,view.pixels.x);
    if(quality?.shadow!==next.shadow){
      sun.shadow.map?.dispose();sun.shadow.map=null;
      sun.shadow.mapSize.set(next.shadow,next.shadow);
    }
    quality=next;
    const {x,y}=view.pixels;
    const ratio=moving?interactionRatio(x,y,devicePixelRatio):Math.min(devicePixelRatio,quality.dpr)*scale;
    if(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(x*ratio)||canvas.height!==Math.floor(y*ratio)){
      renderer.setDrawingBufferSize(x,y,ratio);
    }
  }
  function position(y){
    const {height}=view;
    const distance=positionCamera(camera,view,y);
    if(view.fov){
      const horizon=Math.max(.01,.5-.5/(Math.tan(view.angle)*Math.tan(view.fov*Math.PI/360)));
      const key=[Math.round(horizon*128),night.value,options.weather].join('/');
      if(key!==skyKey){
        skyKey=key;
        const ctx=strip.getContext('2d'),gradient=ctx.createLinearGradient(0,0,0,128*horizon);
        const color=hex=>'#'+new T.Color(hex).lerp(new T.Color(0x10192d),night.value).getHexString();
        gradient.addColorStop(0,color(options.weather==='sun'?0x508ed2:0x667887));
        gradient.addColorStop(1,color(options.weather==='smog'?0xcebea7:0xc9dce6));
        ctx.fillStyle=gradient;ctx.fillRect(0,0,2,128);
        background.needsUpdate=true;
      }
      scene.background=background;
      const span=Math.hypot(view.width,height);
      scene.fog??=new T.Fog(0xc9dce6);
      scene.fog.color.set(options.weather==='smog'?0xcebea7:0xc9dce6).lerp(new T.Color(0x10192d),night.value);
      scene.fog.near=distance+span*.16;
      scene.fog.far=distance+span*(1.02-(atmosphere||0));
      return;
    }
    scene.background=null;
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
    // Do not throttle pointer feedback to the animation frame rate.
    const fps=moving?60:quality.fps;
    if((dirty&&!moving)||now-last>=1000/fps-1){
      // Normalise the intentional 20 fps cap. Ignore idle gaps and drag frames.
      if(!moving&&options.quality==='auto'&&last&&now-last<500){
        const next=adapt((now-last)*Math.min(1,fps/30),true);
        if(next!==scale){scale=next;resize();}
      }
      if(!moving||now-lastActors>=50){
        motion?.tick(now/1000);
        for(const tick of land.animate)tick(now/1000);
        lastActors=now;
      }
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
    if(active()&&(dirty||motion||land.animate.length||land.raining))frame=requestAnimationFrame(render);
  }
  data.ready.then(()=>{if(!disposed){ready=true;report('progress',3);schedule();}}).catch(error=>{if(!disposed)report('error',error);});
  return {
    inspect(point,en){
      if(!land||disposed||!options.buildings)return null;
      const ray=new T.Raycaster(),targets=[];
      ray.setFromCamera({x:2*point.x/view.pixels.x-1,y:1-2*point.y/view.pixels.y},camera);
      land.group.traverseVisible(o=>{
        if(o.userData.houseInfo||o.isInstancedMesh&&o.name==='buildings'||o.name==='parcels')targets.push(o);
      });
      const hit=ray.intersectObjects(targets,false)[0];
      if(!hit)return null;
      const found=pickedBuilding(hit.object,hit.instanceId);
      if(!found)return null;
      const info=buildingInfo(found);
      return {...info,lines:infoLines(info,en)};
    },
    update(input){
      const next=groundView(input,true);
      if(!next)return;
      const changed=view?.pixels.x!==input.width||view?.pixels.y!==input.height;
      if(!!next.fov!==!!camera.isPerspectiveCamera){
        effects.dispose();scene.remove(camera);
        camera=next.fov?new T.PerspectiveCamera():new T.OrthographicCamera();
        effects=weather(camera,sky);scene.add(camera);
        scene.fog=null;landKey=null;
        schedule();
      }
      const interact=next.fov&&!changed&&view&&(next.angle!==view.angle||next.bearing!==view.bearing||
        next.x!==view.x||next.z!==view.z||next.width!==view.width||next.fov!==view.fov);
      view={...next,pixels:{x:input.width,y:input.height}};
      if(interact){
        if(!moving){moving=true;resize();}
        clearTimeout(settle);
        settle=setTimeout(()=>{moving=false;resize();if(deferred||outside())schedule();draw();},180);
      }
      if(changed)resize();
      position(elevation(view.x,view.z));
      draw();
      // Small pans and tilt changes can use the existing overscan around the scene.
      if(changed||outside())schedule();
    },
    configure(value){
      options=value;
      if(value.quality!=='auto')scale=adapt(0,false);
      if(view)resize();
      schedule();
    },
    dispose(){
      disposed=true;
      clearTimeout(settle);background.dispose();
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
