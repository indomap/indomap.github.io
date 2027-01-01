// Leaflet 1.9. Load after leaflet.js. One WebGL context per map layer.
((L)=>{
  if(!L)throw new Error('Load Leaflet before leaflet-indomap.js');
  const home=new URL('./',document.currentScript.src);
  const features=['buildings','landmarks','roads','trees','traffic','pedestrians','trains','buses','streetFurniture','lighting','terrain','shadows'];
  const defaults=Object.fromEntries(features.map(name=>[name,name!=='pedestrians']));
  const settings=[...features,'time','weather','quality'];
  const validate=(key,value)=>{
    if(key==='quality'&&!['auto','low','medium','high','ultra'].includes(value))throw new RangeError('Invalid quality');
    if(features.includes(key)&&typeof value!=='boolean')throw new TypeError(key+' must be boolean');
    if(key==='weather'&&!['sun','cloud','rain','storm','smog'].includes(value))throw new RangeError('Invalid weather');
    if(key==='time'&&(typeof value!=='string'||!/^([01]\d|2[0-3]):?[0-5]\d$/.test(value)))throw new RangeError('Invalid time');
  };
  // Leaflet derives marker, popup, pointer and drag positions from this pair.
  // Only the map with the active rotated layer gets a different pixel space.
  const orientations=new WeakMap();
  function orient(map,layer,bearing){
    const previous=orientations.get(map);
    if(previous&&previous.layer!==layer)throw new Error('Only one rotated INDOMAP layer per map');
    if(!previous&&!bearing)return;
    const center=map.getCenter(),zoom=map.getZoom();
    if(!bearing)previous.restore();
    else if(previous)previous.turn(bearing);
    else{
      let c,s;
      function turn(degrees){
        const a=degrees*Math.PI/180;
        c=Math.cos(a);s=Math.sin(a);
      }
      turn(bearing);
      const rotate=p=>L.point(c*p.x+s*p.y,-s*p.x+c*p.y);
      const inverse=p=>L.point(c*p.x-s*p.y,s*p.x+c*p.y);
      const corners=b=>[b.getTopLeft(),b.getTopRight(),b.getBottomLeft(),b.getBottomRight()];
      const {project,unproject,_getBoundsOffset}=map;
      const methods={
        project(ll,z){return rotate(project.call(map,ll,z));},
        unproject(p,z){return unproject.call(map,inverse(L.point(p)),z);},
        getBounds(){return L.latLngBounds(corners(map.getPixelBounds()).map(p=>map.unproject(p)));},
        _getBoundsOffset(bounds,limit,z){
          const flat=L.bounds(corners(bounds).map(inverse));
          return rotate(_getBoundsOffset.call({project:project.bind(map),_rebound:map._rebound},flat,limit,z));
        },
        getBoundsZoom(bounds,inside,padding){
          const b=L.latLngBounds(bounds),z=map.getZoom();
          const flat=L.bounds(project.call(map,b.getNorthWest(),z),project.call(map,b.getSouthEast(),z));
          const size=map.getSize().subtract(padding||[0,0]);
          const rotated=box=>L.bounds(corners(box).map(rotate)).getSize();
          const target=inside?flat.getSize():rotated(flat);
          const available=inside?rotated(L.bounds([0,0],size)):size;
          const scale=(inside?Math.max:Math.min)(available.x/target.x,available.y/target.y);
          const snap=L.Browser.any3d?map.options.zoomSnap:1;
          let result=map.getScaleZoom(scale,z);
          if(snap)result=(inside?Math.ceil:Math.floor)(Math.round(result*100/snap)/100)*snap;
          return Math.max(map.getMinZoom(),Math.min(map.getMaxZoom(),result));
        }
      };
      const originals=Object.keys(methods).map(key=>[key,Object.getOwnPropertyDescriptor(map,key)]);
      Object.assign(map,methods);
      orientations.set(map,{layer,turn,restore(){
        for(const [key,descriptor] of originals){
          if(descriptor)Object.defineProperty(map,key,descriptor);
          else delete map[key];
        }
        orientations.delete(map);
      }});
    }
    // Reset the pixel origin and all dependent overlays, unless map.remove() is underway.
    if(map._containerId)map.setView(center,zoom,{reset:true,animate:false});
  }
  // Project in rotated Mercator pixels relative to the current map centre.
  // Keep map.project linear so Leaflet's origin, drag and tile maths still work.
  function perspective(map,layer){
    const center=()=>map.containerPointToLayerPoint(map.getSize().divideBy(2));
    const flat=()=>center().add(map.getPixelOrigin());
    function sky(p){
      const a=layer.options.tilt*Math.PI/180;
      return Math.cos(a)+2*p.y*Math.sin(a)*Math.tan(layer.options.fov*Math.PI/360)/map.getSize().y<=0;
    }
    function warp(p,inverse=false){
      const angle=layer.options.tilt*Math.PI/180;
      const f=map.getSize().y/(2*Math.tan(layer.options.fov*Math.PI/360));
      const c=Math.cos(angle),s=Math.sin(angle);
      if(inverse){
        // A ray above the horizon has no ground intersection.
        const size=map.getSize();
        const d=Math.max(Math.hypot(p.x*c,p.y)/(3*Math.hypot(size.x,size.y)),c+p.y*s/f);
        return L.point(p.x*c/d,p.y/d);
      }
      const d=1-p.y*s/f;
      return d<=0?L.point(0,1e7):L.point(p.x/d,p.y*c/d);
    }
    const methods={
      latLngToLayerPoint(ll){return center().add(warp(map.project(ll).subtract(flat())));},
      layerPointToLatLng(p){return map.unproject(flat().add(warp(L.point(p).subtract(center()),true)));},
      getBounds(){
        const {x,y}=map.getSize();
        return L.latLngBounds([[0,0],[x,0],[x,y],[0,y]].map(p=>map.containerPointToLatLng(p)));
      },
      setZoomAround(point,zoom,options){
        const half=map.getSize().divideBy(2);
        const p=point instanceof L.Point?point:map.latLngToContainerPoint(point);
        if(sky(p.subtract(half)))return map.setZoom(zoom,{...options,animate:false});
        const shift=warp(p.subtract(half),true).multiplyBy(1-1/map.getZoomScale(zoom));
        return map.setView(map.unproject(flat().add(shift)),zoom,{...options,animate:false});
      }
    };
    const saved=Object.keys(methods).map(k=>[k,Object.getOwnPropertyDescriptor(map,k)]);
    const animate=map._zoomAnimated;
    map._zoomAnimated=false;
    Object.assign(map,methods);
    const refresh=()=>{
      map.eachLayer(item=>{
        if(item instanceof L.Marker)item.update();
        else if(item instanceof L.DivOverlay)item._updatePosition();
        else if(item instanceof L.Path)item.redraw();
      });
    };
    const el=map.getContainer();
    function ignoreSky(e){
      if(e.target!==el||!sky(map.mouseEventToContainerPoint(e).subtract(map.getSize().divideBy(2))))return;
      e.stopPropagation();
    }
    el.addEventListener('click',ignoreSky,true);
    el.addEventListener('dblclick',ignoreSky,true);
    map.on('move',refresh);
    refresh();
    return ()=>{
      map.off('move',refresh);
      el.removeEventListener('click',ignoreSky,true);
      el.removeEventListener('dblclick',ignoreSky,true);
      for(const [key,value] of saved)if(value)Object.defineProperty(map,key,value);else delete map[key];
      map._zoomAnimated=animate;
      if(map._containerId)refresh();
    };
  }

  function gestures(map,layer){
    const el=map.getContainer(),controller=new AbortController();
    const listen=(name,fn)=>el.addEventListener(name,fn,{capture:true,passive:false,signal:controller.signal});
    let drag,touch,frame;
    const stop=e=>{e.preventDefault();e.stopPropagation();};
    const start=()=>({bearing:layer.options.bearing,tilt:layer.options.tilt});
    function update(base,degrees,dy){
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const max=layer.options.camera==='perspective'?85:60;
        const tilt=Math.min(max,Math.max(0,Math.round(base.tilt-dy*.35)));
        if(tilt!==layer.options.tilt)layer.setTilt(tilt);
        layer.setBearing(Math.round(base.bearing+degrees));
        layer.fire('camerachange',{tilt:layer.options.tilt,bearing:layer.options.bearing});
      });
    }
    const enabled=()=>layer.options.gestures??layer.options.camera==='perspective';
    listen('contextmenu',e=>{if(enabled()&&!e.target.closest('.leaflet-control'))stop(e);});
    listen('pointerdown',e=>{
      if(!enabled()||e.button!==2||e.target.closest('.leaflet-control'))return;
      stop(e);el.setPointerCapture(e.pointerId);
      drag={...start(),x:e.clientX,y:e.clientY,id:e.pointerId};
    });
    listen('pointermove',e=>{
      if(drag?.id!==e.pointerId)return;
      stop(e);update(drag,(e.clientX-drag.x)*.45,e.clientY-drag.y);
    });
    listen('lostpointercapture',e=>{if(drag?.id===e.pointerId)drag=null;});
    const pair=([a,b])=>({y:(a.clientY+b.clientY)/2,angle:Math.atan2(b.clientY-a.clientY,b.clientX-a.clientX),
      span:Math.max(1,Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY))});
    listen('touchstart',e=>{
      if(!enabled()||e.touches.length!==2||e.target.closest('.leaflet-control'))return;
      stop(e);touch={...start(),...pair(e.touches),zoom:map.getZoom()};
    });
    listen('touchmove',e=>{
      if(!touch||e.touches.length!==2)return;
      stop(e);
      const p=pair(e.touches);
      update(touch,(p.angle-touch.angle)*180/Math.PI,p.y-touch.y);
      const z=Math.round(touch.zoom+Math.log2(p.span/touch.span));
      if(z!==map.getZoom()&&map.touchZoom?.enabled())map.setZoom(z,{animate:false});
    });
    for(const name of ['touchend','touchcancel'])listen(name,()=>{touch=null;});
    return ()=>{controller.abort();cancelAnimationFrame(frame);};
  }
  L.Indomap=L.Layer.extend({
    options:{
      camera:'isometric',fov:50,
      ...defaults,quality:'auto',renderer:'native',pane:'tilePane',url:home.href,tilt:30,bearing:0,time:'10:00',weather:'sun',
      attribution:'<a href="https://indomap.github.io/">INDOMAP</a> &middot; &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &middot; <a href="https://docs.overturemaps.org/attribution/">Overture</a> &middot; <a href="https://creativecommons.org/licenses/by/4.0/">Google Open Buildings</a>'
    },
    initialize(options){
      L.setOptions(this,options);
      if(!['native','iframe'].includes(this.options.renderer))throw new RangeError('Invalid renderer');
      for(const key of settings)validate(key,this.options[key]);
      this.setFov(this.options.fov);
      const tilt=this.options.tilt;
      this.setCamera(this.options.camera);
      this.setTilt(this.options.camera==='2d'?0:tilt);
      this.setBearing(this.options.bearing);
      this._url=new URL(this.options.url,document.baseURI);
      if(!['http:','https:'].includes(this._url.protocol))throw new Error('Expected HTTP(S) renderer URL');
    },
    setCamera(camera){
      if(!['2d','isometric','perspective'].includes(camera))throw new RangeError('Invalid camera');
      if(camera==='perspective'&&this.options.renderer!=='native')throw new Error('Perspective requires native renderer');
      const old=this.options.camera;
      this.options.camera=camera;
      if(this._frame&&old!==camera){
        this._detachCamera?.();
        this._detachCamera=camera==='perspective'?perspective(this._map,this):null;
      }
      return this.setTilt(camera==='2d'?0:old==='2d'?40:Math.min(this.options.tilt,camera==='perspective'?85:this.options.renderer==='native'?60:45));
    },
    setFov(fov){
      if(!Number.isFinite(fov)||fov<25||fov>80)throw new RangeError('FOV must be 25 to 80 degrees');
      this.options.fov=fov;
      if(this._frame&&this.options.camera==='perspective')this._map.fire('move');
      return this;
    },
    setTilt(tilt){
      const max=this.options.camera==='perspective'?85:this.options.renderer==='native'?60:45;
      if(!Number.isFinite(tilt)||tilt<0||tilt>max)throw new RangeError('Tilt must be 0 to '+max+' degrees');
      this.options.tilt=this.options.camera==='2d'?0:tilt;
      if(this._frame){
        if(this._detachCamera)this._map.fire('move');
        else this._sync();
      }
      return this;
    },
    setBearing(value){
      if(!Number.isFinite(value))throw new RangeError('Bearing must be finite');
      let bearing=value%360||0;
      if(bearing<0)bearing+=360;
      if(bearing&&this.options.renderer!=='native')throw new Error('Bearing requires native renderer');
      if(this._frame&&bearing===this.options.bearing)return this;
      const turning=this.options.bearing&&bearing;
      this.options.bearing=bearing;
      if(this._frame){
        // Once rotated, only the angle changes. Keep perspective hooks installed.
        if(turning){orient(this._map,this,bearing);return this;}
        this._detachCamera?.();
        orient(this._map,this,bearing);
        if(this.options.camera==='perspective')this._detachCamera=perspective(this._map,this);
      }
      return this;
    },
    ...Object.fromEntries(settings.map(key=>[
      'set'+key[0].toUpperCase()+key.slice(1),function(value){
        if(this.options.renderer!=='native')throw new Error('Requires native renderer');
        validate(key,value);
        this.options[key]=value;
        this._native?.configure(this.options);
        return this;
      }
    ])),
    _loadRenderer(){return import(new URL('assets/modules/leaflet.js',home).href);},
    inspectBuilding(point,en=false){return this._native?.inspect(point,en)??null;},
    onAdd(map){
      if(map.options.crs!==L.CRS.EPSG3857)throw new Error('INDOMAP requires EPSG:3857');
      if(this.options.renderer==='native'){
        const canvas=this._frame=document.createElement('canvas');
        canvas.className='leaflet-zoom-animated';
        canvas.style.cssText='position:absolute;left:0;top:0;pointer-events:none;transform-origin:0 0';
        canvas.setAttribute('aria-hidden','true');
        this.getPane().appendChild(canvas);
        if(this.options.bearing)orient(map,this,this.options.bearing);
        if(this.options.camera==='perspective')this._detachCamera=perspective(map,this);
        if(map.getContainer&&this.options.gestures!==false)this._detachGestures=gestures(map,this);
        this._sync();
        const current=()=>this._frame===canvas;
        this._loadRenderer().then(({createRenderer})=>{
          if(!current())return;
          this.fire('progress',{stage:2});
          this._native=createRenderer(canvas,this._url,this.options,(type,error)=>{
            if(current())this.fire(type,type==='progress'?{stage:error}:{error});
          });
          this._sync();
        }).catch(error=>{if(current())this.fire('error',{error});});
        return;
      }
      const frame=this._frame=document.createElement('iframe');
      frame.title='INDOMAP 3D';
      frame.tabIndex=-1;
      frame.className='leaflet-zoom-animated';
      frame.style.cssText='position:absolute;left:0;top:0;border:0;pointer-events:none;transform-origin:0 0';
      const {lat,lng}=map.getCenter(),{time,weather,tilt}=this.options;
      const height=Math.max(8,map.getSize().y*40075017/map.options.crs.scale(map.getZoom()));
      this._url.hash=new URLSearchParams({leaflet:1,ui:'none',time:time.replace(':',''),weather,
        view:[lat,lng,0,height,0,90-tilt].join(',')});
      this._listen=e=>{
        if(e.source!==frame.contentWindow||e.origin!==this._url.origin)return;
        const state=e.data?.indomap;
        if(state==='leaflet-camera'){this._connected=true;this.fire('progress',{stage:3});this._sync();}
        if(state==='ready'||state==='error'){
          clearTimeout(this._timeout);
          this.fire(state==='ready'&&this._connected?'load':'error');
        }
      };
      this._timeout=setTimeout(()=>this.fire('error',{reason:'timeout'}),90000);
      window.addEventListener('message',this._listen);
      frame.src=this._url.href;
      this.getPane().appendChild(frame);
      this._sync();
    },
    onRemove(){
      this._detachGestures?.();this._detachCamera?.();
      this._detachGestures=this._detachCamera=null;
      clearTimeout(this._timeout);
      this._native?.dispose();
      this._native=null;
      if(this._listen)window.removeEventListener('message',this._listen);
      this._frame.remove();
      this._frame=this._listen=null;
      this._connected=false;
      if(orientations.get(this._map)?.layer===this)orient(this._map,this,0);
    },
    getEvents(){return {move:this._sync,resize:this._sync,viewreset:this._sync,zoomanim:this._animate};},
    _animate({center,zoom}){
      const map=this._map,scale=map.getZoomScale(zoom);
      const shift=map.project(this._center,zoom).subtract(map.project(center,zoom));
      const origin=map.containerPointToLayerPoint([0,0]).add(shift).add(map.getSize().multiplyBy((1-scale)/2));
      L.DomUtil.setTransform(this._frame,origin,scale);
    },
    _sync(){
      if(!this._frame)return;
      const map=this._map,frame=this._frame,size=map.getSize();
      const {lat,lng}=this._center=map.getCenter();
      L.DomUtil.setPosition(frame,map.containerPointToLayerPoint([0,0]));
      frame.style.width=size.x+'px';
      frame.style.height=size.y+'px';
      const view={
        indomap:'leaflet-view',lat,lng,width:size.x,height:size.y,
        world:map.options.crs.scale(map.getZoom()),tilt:this.options.tilt
      };
      if(this._native){
        const {camera,fov,bearing}=this.options;
        this._native.update({...view,bearing,...(camera==='perspective'?{camera,fov}:{})});
      }
      if(this._connected)frame.contentWindow.postMessage(view,this._url.origin);
    }
  });
  L.indomap=options=>new L.Indomap(options);
})(window.L);
