export const motions={still:'Diam',car:'Ikuti mobil',train:'Ikuti kereta',orbit:'Orbit',in:'Dolly in',out:'Dolly out',up:'Crane up',down:'Crane down',pan:'Pan',tilt:'Tilt',fly:'Flyover',reveal:'Reveal',lapse:'Timelapse'};
export const transitions={flight:'Terbang',cut:'Cut',dissolve:'Cross dissolve',black:'Pudar ke hitam',white:'Pudar ke putih',zoom:'Zoom',whip:'Whip pan'};
export const skies={sun:'Cerah',cloud:'Berawan',rain:'Hujan',storm:'Badai',smog:'Polusi'};
export const styles={fade:'Pudar',slide:'Geser',type:'Mesin tik'};
export const presets={
  'Cinematic City':['orbit','in','reveal'],
  'Landmark Showcase':['in','orbit','out'],
  'Drone Exploration':['up','fly','down'],
  'Sunrise to Sunset':['lapse','lapse','lapse'],
  'Day to Night':['tilt','pan','orbit'],
  'Travel Vlog':['pan','in','fly'],
  'Vertical Shorts':['in','fly','out'],
  'Railway Journey':['fly','pan','fly'],
  'Wonderful Indonesia':['reveal','orbit','up'],
  'Before the Rain':['out','tilt','in']
};
export function template(rows,name){
  return rows.map((s,i)=>{
    const t=i/Math.max(1,rows.length-1),short=name==='Vertical Shorts';
    const scene={...s,motion:presets[name][i%3],duration:short?3:7,transition:short?'cut':'flight',title:s.name};
    if(name==='Before the Rain')scene.weather=t<.4?'sun':t<.8?'cloud':'rain';
    if(name==='Day to Night')scene.time=Math.round(540+t*720);
    if(name==='Sunrise to Sunset'){
      scene.time=Math.round(330+810*i/rows.length);
      scene.until=Math.round(330+810*(i+1)/rows.length);
    }
    return scene;
  });
}
export const events={august:'Upacara 17 Agustus',hut:'HUT Jakarta',betawi:'Festival Kuliner Betawi',newyear:'Tahun Baru di Monas'};
const bounds={speed:[0,3],duration:[.5,120],travel:[.2,30],time:[0,1439],until:[0,1439],cars:[0,1],people:[0,1],strength:[-2,2]};
export function sceneFields(s){
  const out={};
  for(const [key,[min,max]] of Object.entries(bounds))
    if(Number.isFinite(s[key]))out[key]=Math.max(min,Math.min(max,s[key]));
  for(const [key,options] of Object.entries({motion:motions,transition:transitions,weather:skies,style:styles,event:events}))
    if(typeof s[key]==='string'&&Object.hasOwn(options,s[key]))out[key]=s[key];
  if(typeof s.logo==='string'&&s.logo.length<100000&&/^data:image\/png;base64,[\w+/=]+$/.test(s.logo))out.logo=s.logo;
  for(const key of ['title','subtitle'])if(typeof s[key]==='string')out[key]=s[key].slice(0,100);
  return out;
}
export function pose(s,t){
  const v={...s},k=t*(s.strength??1),angle=s.bearing*Math.PI/180;
  switch(s.motion){
    case 'orbit':v.bearing+=120*k;break;
    case 'in':v.height*=.5**k;break;
    case 'out':v.height*=2**k;break;
    case 'up':case 'down':v.elevation+=(s.motion==='up'?30:-30)*k;v.height*=1.5**(s.motion==='up'?k:-k);break;
    case 'pan':case 'fly':{
      const a=angle+(s.motion==='pan'?Math.PI/2:0);
      v.x+=-Math.sin(a)*s.height*k;v.z-=Math.cos(a)*s.height*k;break;
    }
    case 'tilt':v.elevation+=35*k;break;
    case 'reveal':v.height*=2**k;v.bearing+=55*k;v.elevation+=25*k;break;
  }
  v.height=Math.max(8,Math.min(400000,v.height));
  v.elevation=Math.max(5,Math.min(90,v.elevation));
  return v;
}

// Draw in output coordinates so portrait, landscape and preview use the same layout.
export function overlay(ctx,frame){
  if(!frame)return;
  const {scene,progress,rest,shade}=frame,{width:w,height:h}=ctx.canvas;
  ctx.save();
  if(frame.previous){
    ctx.globalAlpha=1-progress;
    ctx.drawImage(frame.previous,0,0,w,h);
  }
  if(shade){
    ctx.globalAlpha=shade;
    ctx.fillStyle=scene.transition==='white'?'white':'black';
    ctx.fillRect(0,0,w,h);
  }
  if(rest){
    const n=Math.min(w/19,h/11),a=Math.min(1,progress*7,(1-progress)*7);
    ctx.globalAlpha=Math.max(0,a);
    const logo=frame.logo;
    if(logo?.naturalWidth){
      const k=Math.min(w*.17/logo.naturalWidth,h*.13/logo.naturalHeight);
      ctx.drawImage(logo,w*.94-logo.naturalWidth*k,h*.06,logo.naturalWidth*k,logo.naturalHeight*k);
    }
    ctx.translate(w*.07+(scene.style==='slide'?(a-1)*w*.15:0),h*.76);
    ctx.fillStyle='white';ctx.shadowColor='#000';ctx.shadowBlur=n*.22;ctx.shadowOffsetY=n*.05;
    for(const [i,str] of [scene.title,scene.subtitle].entries()){
      if(!str)continue;
      ctx.font=(i?'500 '+n*.62:'bold '+n)+'px system-ui';
      ctx.fillText(scene.style==='type'?str.slice(0,Math.ceil(progress*2*str.length)):str,0,i*n,w*.86);
    }
  }
  ctx.restore();
}
