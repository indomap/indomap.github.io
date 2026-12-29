// <indo-map>: the map inside another website. Load this file with a plain
// <script>, see "Memasang di situs lain" in README.md. The map runs in a frame of
// its own, so neither page can touch the styles, ids or address of the other.
// It isn't part of the bundle: this file is served as it stands here.
(()=>{
  if(window.Indomap)return;
  const HOME=new URL('./',document.currentScript?.src||'https://indomap.github.io/').href;
  const SKIES=['sun','cloud','rain','storm','smog'],PARTS=['panel','map','labels','tools'];
  // What the map shows by itself: height in metres, compass angle and tilt.
  const USUAL=[840,48,35];
  const number=s=>s.trim()?Number(s):NaN;

  // 'lat,lon' or 'lat,lon,height,bearing,elevation' as the map reads it, or null.
  function place(text){
    const given=String(text).split(',').map(number);
    if(given.length<2||given.length>5||!given.every(Number.isFinite))return null;
    const [lat,lon,height,bearing,elevation]=[...given,...USUAL.slice(given.length-2)];
    if(lat<-11.2||lat>-4.8||lon<104.5||lon>125.5||height<8||height>2600000||Math.abs(bearing)>360||elevation<5||elevation>90)return null;
    return [lat,lon,0,height,bearing,elevation].join(',');
  }

  // Turns the attributes into the part after # of the address. Each value that
  // makes no sense is named in `wrong` and left out.
  function read(options){
    const found={},wrong=[];
    const take=(name,key,value)=>{if(value===null)wrong.push(name);else found[key]=value;};
    if(options.view){
      const link=new URLSearchParams(String(options.view).split('#').pop());
      const row=link.get('view');
      take('view','view',row&&row.split(',').length===6&&row.split(',').every(s=>Number.isFinite(number(s)))?row:null);
      for(const key of ['time','weather'])if(link.get(key))found[key]=link.get(key);
    }
    if(options.place)take('place','view',place(options.place));
    if(options.time)take('time','time',/^([01]\d|2[0-3]):?([0-5]\d)$/.test(options.time)?options.time.replace(':',''):null);
    if(options.weather)take('weather','weather',SKIES.includes(options.weather)?options.weather:null);
    if(options.lang)take('lang','language',/^(id|en)\b/i.exec(options.lang)?.[1].toLowerCase()??null);
    const ui=(options.ui??'all').trim().split(/[\s,]+/).filter(Boolean);
    const all=!ui.length||ui.includes('all'),none=ui.includes('none');
    if(!all&&!none&&!ui.every(part=>PARTS.includes(part)))wrong.push('ui');
    found.ui=all?'all':none?'none':PARTS.filter(part=>ui.includes(part)).join('.')||'all';
    return {found,wrong};
  }
  const hash=found=>'#'+Object.entries(found).map(([key,value])=>key+'='+value).join('&');

  const STYLE=`:host{display:block;position:relative;height:480px;overflow:hidden}
    :host([hidden]){display:none}
    iframe{display:block;width:100%;height:100%;border:0;background:none;color-scheme:normal}
    p{position:absolute;right:6px;bottom:6px;margin:0;padding:2px 7px;border-radius:6px;background:#102322b3;color:#fff;font:11px/1.5 system-ui,sans-serif}
    a{color:inherit}`;
  const CREDIT='© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · <a href="https://indomap.github.io/" target="_blank" rel="noopener">INDOMAP</a>';
  const LIVE=['view','place','time','weather','lang','ui'];

  class IndoMapElement extends HTMLElement{
    static observedAttributes=[...LIVE,'interactive','label'];
    #frame=null;#credit=null;#sent={};#ready=false;#turn=0;#due=false;
    #hear=event=>{
      // Any frame can send a message, so only listen to the map in here.
      if(!this.#frame||event.source!==this.#frame.contentWindow||event.origin!==new URL(HOME).origin)return;
      const state=event.data?.indomap;
      if(state==='ready'){
        this.#ready=true;
        this.#send();
      }
      if(state==='ready'||state==='error')this.dispatchEvent(new CustomEvent(state));
    };
    constructor(){
      super();
      const root=this.attachShadow({mode:'open'}),style=document.createElement('style');
      style.textContent=STYLE;
      root.append(style);
    }
    connectedCallback(){
      addEventListener('message',this.#hear);
      // Frameworks set the attributes right after they add the element.
      queueMicrotask(()=>{if(this.isConnected&&!this.#frame)this.#open();});
    }
    disconnectedCallback(){
      removeEventListener('message',this.#hear);
      this.#frame?.remove();
      this.#credit?.remove();
      this.#frame=this.#credit=null;
      this.#ready=false;
    }
    attributeChangedCallback(name){
      if(!this.#frame)return;
      if(!LIVE.includes(name)){this.#dress();return;}
      if(this.#due)return;
      this.#due=true;
      queueMicrotask(()=>{this.#due=false;this.#send();});
    }
    // Flies to 'lat,lon' or 'lat,lon,height,bearing,elevation', also when it was the last place.
    goTo(target){
      const row=place(target);
      if(!row)throw RangeError('indo-map: tempat tidak dikenal: '+target);
      this.removeAttribute('view');
      this.setAttribute('place',target);
      delete this.#sent.view;
    }
    #read(){
      const {found,wrong}=read(Object.fromEntries(LIVE.map(name=>[name,this.getAttribute(name)])));
      for(const name of wrong)console.warn(`indo-map: nilai ${name}="${this.getAttribute(name)}" tidak dikenal`);
      return found;
    }
    #open(){
      const frame=this.#frame=document.createElement('iframe');
      this.#sent=this.#read();
      frame.allow='fullscreen; clipboard-write'+(navigator.share?'; web-share':'');
      frame.loading=this.getAttribute('loading')==='lazy'?'lazy':'eager';
      frame.src=HOME+hash(this.#sent);
      this.#dress();
      this.shadowRoot.append(frame);
    }
    #dress(){
      const still=this.getAttribute('interactive')==='false';
      this.#frame.title=this.getAttribute('label')||'Peta 3D INDOMAP';
      // Takes the frame out of the way of the mouse, touch and the Tab key.
      this.#frame.inert=still;
      this.#frame.style.pointerEvents=still?'none':'';
      if(still&&!this.#credit){
        // The button with the sources is out of reach, and the licence asks for them.
        this.#credit=document.createElement('p');
        this.#credit.innerHTML=CREDIT;
        this.shadowRoot.append(this.#credit);
      }else if(!still){this.#credit?.remove();this.#credit=null;}
    }
    // The map picks up a new address without loading again. It holds all values,
    // for a reload of the frame, and `changed` names the ones that are new.
    #send(){
      if(!this.#ready||!this.#frame)return;
      const now=this.#read(),changed=Object.keys(now).filter(key=>now[key]!==this.#sent[key]);
      this.#sent=now;
      if(!changed.length)return;
      // replace() adds nothing to the history of the page around the map.
      this.#frame.contentWindow.location.replace(HOME+hash({...now,changed:changed.join('.'),n:++this.#turn}));
    }
  }
  if(!customElements.get('indo-map'))customElements.define('indo-map',IndoMapElement);

  window.Indomap={
    // Fills `target`, an element or a selector, and returns the <indo-map>.
    mount(target,options={}){
      const box=typeof target==='string'?document.querySelector(target):target;
      if(!box)throw Error('Indomap.mount: elemen tujuan tidak ditemukan');
      const map=document.createElement('indo-map');
      for(const [name,value] of Object.entries(options))if(value!=null)map.setAttribute(name,value);
      box.replaceChildren();
      // A box without a height of its own gets the usual one of the map.
      if(box.clientHeight)map.style.height='100%';
      box.append(map);
      return map;
    },
    address:options=>HOME+hash(read(options).found)
  };
  // Pages written for the old name DIJAWA keep working.
  if(!customElements.get('dijawa-map'))customElements.define('dijawa-map',class extends IndoMapElement{});
  window.Dijawa=window.Indomap;
})();
