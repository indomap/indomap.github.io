// Leaflet 1.9. Load after leaflet.js. One WebGL context per map layer.
((L)=>{
  if(!L)throw new Error('Load Leaflet before leaflet-indomap.js');
  const home=new URL('./',document.currentScript.src);
  L.Indomap=L.Layer.extend({
    options:{
      pane:'tilePane',url:home.href,tilt:30,time:'10:00',weather:'sun',
      attribution:'<a href="https://indomap.github.io/">INDOMAP</a> &middot; &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &middot; <a href="https://docs.overturemaps.org/attribution/">Overture</a> &middot; <a href="https://creativecommons.org/licenses/by/4.0/">Google Open Buildings</a>'
    },
    initialize(options){
      L.setOptions(this,options);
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
    onAdd(map){
      if(map.options.crs!==L.CRS.EPSG3857)throw new Error('INDOMAP requires EPSG:3857');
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
      window.removeEventListener('message',this._listen);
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
      if(this._connected)frame.contentWindow.postMessage({
        indomap:'leaflet-view',lat,lng,width:size.x,height:size.y,
        world:map.options.crs.scale(map.getZoom()),tilt:this.options.tilt
      },this._url.origin);
    }
  });
  L.indomap=options=>new L.Indomap(options);
})(window.L);
