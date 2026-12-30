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
    document.body.classList.add('loading');
    layer=L.indomap(config).on('load',()=>{
      document.body.classList.remove('loading');
      status.hidden=true;
    }).on('error',()=>{
      document.body.classList.remove('loading');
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
  function reset(renderer='iframe'){
    picker.value=renderer;
    settings={...initial};
    mount();
  }
  reset(new URLSearchParams(location.search).get('renderer')==='native'?'native':'iframe');
  return {options,reset};
}
