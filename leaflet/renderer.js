// Both pages keep their Leaflet map and markers when replacing the 3D layer.
export function rendererControls(map,onLayer=()=>{}){
  const $=selector=>document.querySelector(selector);
  const picker=$('#renderer'),status=$('#status'),north=$('#north');
  const inputs={
    tilt:$('#tilt'),bearing:$('#bearing'),time:$('#time,#clock'),
    weather:$('#weather'),quality:$('#quality')
  };
  for(const box of document.querySelectorAll('#layers input')){
    inputs[box.id||box.value.toLowerCase()]=box;
  }
  const defaults=L.Indomap.prototype.options;
  const initial=Object.fromEntries(Object.keys(inputs).map(key=>[key,defaults[key]]));
  initial.tilt=40;
  let settings,layer;
  const progress=status.querySelector?.('progress');
  const query=new URLSearchParams(location.search);

  function options(){
    const renderer=picker.value;
    const {tilt,time,weather}=settings;
    return renderer==='iframe'
      ? {renderer,tilt:Math.min(45,tilt),time,weather}
      : {renderer,...settings};
  }
  function display(key,value){
    const input=inputs[key];
    if(input.type==='checkbox')input.checked=value;
    else input.value=value;
    if(input.options)input.dispatchEvent(new Event('sync'));
    if(input.type==='range')input.nextElementSibling.value=value+'°';
    if(key==='bearing'&&north)north.querySelector('svg').style.transform='rotate('+-value+'deg)';
  }
  function mount(){
    const config=options(),iframe=config.renderer==='iframe';
    layer?.remove();
    document.body.dataset.renderer=config.renderer;
    inputs.tilt.max=iframe?45:60;
    for(const [key,input] of Object.entries(inputs)){
      input.disabled=!(key in config);
      display(key,config[key]??settings[key]);
    }
    status.hidden=false;
    status.firstElementChild.hidden=false;
    status.lastElementChild.hidden=true;
    if(progress){progress.hidden=false;progress.value=1;}
    picker.dispatchEvent?.(new Event('sync'));
    document.body.classList.add('loading');
    const current=L.indomap(config);
    layer=current;
    current.on('progress',e=>{
      if(progress&&current===layer)progress.value=e.stage;
    }).on('load',()=>{
      if(current!==layer)return;
      if(progress)progress.value=progress.max;
      document.body.classList.remove('loading');
      status.hidden=true;
    }).on('error',()=>{
      if(current!==layer)return;
      if(!iframe){
        // Let the failing renderer finish its callback before disposal.
        queueMicrotask(()=>{
          if(current!==layer)return;
          picker.value='iframe';
          mount();
        });
        return;
      }
      document.body.classList.remove('loading');
      if(progress)progress.hidden=true;
      status.firstElementChild.hidden=true;
      status.lastElementChild.hidden=false;
    }).addTo(map);
    onLayer(layer);
  }
  function change(key,value){
    display(key,value);
    if(value===layer.options[key])return;
    settings[key]=value;
    // The diorama reads time and weather from its initial URL.
    if(picker.value==='iframe'&&key!=='tilt')mount();
    else layer['set'+key[0].toUpperCase()+key.slice(1)](value);
  }
  for(const [key,input] of Object.entries(inputs)){
    input[input.type==='range'?'oninput':'onchange']=()=>{
      if(input.disabled)return;
      change(key,input.type==='checkbox'?input.checked:input.type==='range'?input.valueAsNumber:input.value||settings[key]);
    };
  }
  if(north)north.onclick=()=>change('bearing',0);
  picker.onchange=mount;
  function reset(renderer='native',params=null){
    picker.value=renderer;
    settings={...initial};
    if(params)for(const [key,input] of Object.entries(inputs)){
      const raw=params.get(key);
      if(!raw)continue;
      if(input.type==='checkbox'&&['true','false'].includes(raw))settings[key]=raw==='true';
      else if(input.type==='range'&&/^\d+$/.test(raw)&&+raw>=+input.min&&+raw<=(key==='tilt'?60:+input.max))settings[key]=+raw;
      else if(input.type==='time'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(raw))settings[key]=raw;
      else if(input.options&&Array.from(input.options).some(o=>o.value===raw))settings[key]=raw;
    }
    mount();
  }
  reset(query.get('renderer')==='iframe'?'iframe':'native',query);
  return {options,reset,settings:()=>({renderer:picker.value,...settings})};
}
