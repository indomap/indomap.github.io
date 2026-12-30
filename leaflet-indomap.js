// Leaflet 1.9. Load after leaflet.js. One WebGL context per map layer.
((L)=>{
  if(!L)throw new Error('Load Leaflet before leaflet-indomap.js');
  const home=new URL('./',document.currentScript.src);
  const features=['buildings','landmarks','roads','trees','traffic','pedestrians','terrain','shadows'];
  const defaults=Object.fromEntries(features.map(name=>[name,name!=='pedestrians']));
  const settings=[...features,'time','weather','quality'];
  const validate=(key,value)=>{
    if(key==='quality'&&!['auto','low','medium','high','ultra'].includes(value))throw new RangeError('Invalid quality');
    if(features.includes(key)&&typeof value!=='boolean')throw new TypeError(key+' must be boolean');
    if(key==='weather'&&!['sun','cloud','rain','storm','smog'].includes(value))throw new RangeError('Invalid weather');
    if(key==='time'&&(typeof value!=='string'||!/^([01]\d|2[0-3]):?[0-5]\d$/.test(value)))throw new RangeError('Invalid time');
  };
  L.Indomap=L.Layer.extend({
    options:{
      ...defaults,quality:'auto',renderer:'native',pane:'tilePane',url:home.href,tilt:30,time:'10:00',weather:'sun',
      attribution:'<a href="https://indomap.github.io/">INDOMAP</a> &middot; &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &middot; <a href="https://docs.overturemaps.org/attribution/">Overture</a> &middot; <a href="https://creativecommons.org/licenses/by/4.0/">Google Open Buildings</a>'
    },
    initialize(options){
      L.setOptions(this,options);
      if(!['native','iframe'].includes(this.options.renderer))throw new RangeError('Invalid renderer');
      for(const key of settings)validate(key,this.options[key]);
      this.setTilt(this.options.tilt);
      this._url=new URL(this.options.url,document.baseURI);
      if(!['http:','https:'].includes(this._url.protocol))throw new Error('Expected HTTP(S) renderer URL');
    },
    setTilt(tilt){
      if(!Number.isFinite(tilt)||tilt<0||tilt>45)throw new RangeError('Tilt must be 0 to 45 degrees');
      this.options.tilt=tilt;
      if(this._frame)this._sync();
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
    onAdd(map){
      if(map.options.crs!==L.CRS.EPSG3857)throw new Error('INDOMAP requires EPSG:3857');
      if(this.options.renderer==='native'){
        const canvas=this._frame=document.createElement('canvas');
        canvas.className='leaflet-zoom-animated';
        canvas.style.cssText='position:absolute;left:0;top:0;pointer-events:none;transform-origin:0 0';
        canvas.setAttribute('aria-hidden','true');
        this.getPane().appendChild(canvas);
        this._sync();
        const current=()=>this._frame===canvas;
        this._loadRenderer().then(({createRenderer})=>{
          if(!current())return;
          this._native=createRenderer(canvas,this._url,this.options,(type,error)=>{
            if(current())this.fire(type,{error});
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
        if(state==='leaflet-camera'){this._connected=true;this._sync();}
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
      clearTimeout(this._timeout);
      this._native?.dispose();
      this._native=null;
      if(this._listen)window.removeEventListener('message',this._listen);
      this._frame.remove();
      this._frame=this._listen=null;
      this._connected=false;
    },
    getEvents(){return {move:this._sync,resize:this._sync,viewreset:this._sync,zoomanim:this._animate};},
    _animate({center,zoom}){
      const map=this._map,scale=map.getZoomScale(zoom);
      const shift=map.project(this._center,zoom).subtract(map.project(center,zoom));
      const origin=map.containerPointToLayerPoint([0,0]).add(shift).add(map.getSize().multiplyBy((1-scale)/2));
      L.DomUtil.setTransform(this._frame,origin,scale);
    },
    _sync(){
      const map=this._map,frame=this._frame,size=map.getSize();
      const {lat,lng}=this._center=map.getCenter();
      L.DomUtil.setPosition(frame,map.containerPointToLayerPoint([0,0]));
      frame.style.width=size.x+'px';
      frame.style.height=size.y+'px';
      const view={
        indomap:'leaflet-view',lat,lng,width:size.x,height:size.y,
        world:map.options.crs.scale(map.getZoom()),tilt:this.options.tilt
      };
      this._native?.update(view);
      if(this._connected)frame.contentWindow.postMessage(view,this._url.origin);
    }
  });
  L.indomap=options=>new L.Indomap(options);
})(window.L);
