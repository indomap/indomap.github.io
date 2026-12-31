import {events,motions,skies,styles,transitions} from './video-scenes.js';

export function field(title,value,change,options={},wide=false){
  const label=document.createElement('label');
  if(wide)label.className='wide';
  const el=document.createElement(options.items?'select':'input');
  if(options.items){
    for(const [key,name] of Object.entries(options.items))el.add(new Option(name,key));
  }else Object.assign(el,options);
  el.setAttribute('aria-label',title);
  el.value=value??(options.items&&!Object.hasOwn(options.items,'')?Object.keys(options.items)[0]:'');
  el.onchange=()=>{
    if(!el.checkValidity()){el.reportValidity();return;}
    const v=el.value;
    change(!v?undefined:el.type==='number'?+v:el.type==='time'?el.valueAsNumber/60000:v);
  };
  label.append(title,el);
  return label;
}
export const number=(min,max,step=.1)=>({type:'number',min,max,step,placeholder:'Otomatis'});
export function sceneControls(s,set){
  const prop=(title,key,options,wide=false)=>{
    const value=options.type==='time'&&s[key]!=null?new Date(s[key]*60000).toISOString().slice(11,16):s[key];
    return field(title,value,v=>set(key,v),options,wide);
  };
  const density={items:{'':'Ikuti peta','0':'0%', '0.25':'25%', '0.5':'50%', '0.75':'75%', '1':'100%'}};
  return [
    prop('Durasi (detik)','duration',number(.5,120)),
    prop('Kamera','motion',{items:motions}),
    prop('Gerakan (±)','strength',number(-2,2)),
    prop('Transisi masuk','transition',{items:transitions}),
    prop('Transisi (detik)','travel',number(.2,30)),
    prop('Cuaca','weather',{items:{'':'Ikuti peta',...skies}}),
    prop('Jam lokal','time',{type:'time'}),
    prop('Akhir timelapse','until',{type:'time'}),
    ...[['Kendaraan','cars'],['Pejalan kaki','people']].map(([title,key])=>
      field(title,s[key],v=>set(key,v===undefined?v:+v),density)),
    prop('Acara Jakarta','event',{items:{'':'Ikuti peta',...events}}),
    prop('Laju aktivitas (×)','speed',number(0,3)),
    prop('Judul','title',{maxLength:100},true),
    prop('Subtitel','subtitle',{maxLength:100},true),
    prop('Animasi teks','style',{items:styles},true)
  ];
}
export function pickFile(accept,done){
  const input=document.createElement('input');
  input.type='file';input.accept=accept;
  input.onchange=()=>{if(input.files[0])done(input.files[0]);};
  input.click();
}
