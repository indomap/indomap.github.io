import {KX,KY,LAT0,LON0} from './jakpus.js';
import {presets,template,overlay} from './video-scenes.js';
import {field,number,sceneControls,pickFile} from './video-controls.js';
import {media,microphone,soundtrack,listen,aac} from './video-audio.js';
import {project,downloadProject,loadProject} from './video-project.js';
import { store } from './games.js';
import { icon, label } from './icons.js';
import { ask } from './dialog.js';
import { toast } from './share.js';
import { view as size } from './view-size.js';
import { cropFrame } from './photo.js';
import { maxStops, tempos, timeline, validStops } from './tour-path.js';
import { canRecord, canRender } from './video-support.js';

const $=id=>document.getElementById(id);
const shapes={Layar:0,'16:9':16/9,'1:1':1,'9:16':9/16};
const names={lambat:'Lambat',sedang:'Sedang',cepat:'Cepat'};
const clock=s=>s>0&&s<1?s.toFixed(1)+' dtk':Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

function element(tag,className,...children){
  const el=document.createElement(tag);
  el.className=className;
  el.append(...children);
  return el;
}
// Buttons of which one is always on.
export function choice(title,options,current,pick){
  const group=element('div','choice',...Object.entries(options).map(([value,name])=>{
    const b=element('button',value===current?'on':'');
    label(b,name);
    b.setAttribute('aria-pressed',value===current);
    b.onclick=()=>pick(value);
    return b;
  }));
  group.setAttribute('role','group');
  group.setAttribute('aria-label',title);
  const row=element('div','setting',element('span','',title),group);
  return row;
}
// Centre of the map, small enough to keep twenty of them in the browser.
function thumbnail(source){
  const canvas=element('canvas','');
  Object.assign(canvas,{width:192,height:120});
  const f=cropFrame(source.width,source.height,1.6);
  canvas.getContext('2d').drawImage(source,f.x,f.y,f.w,f.h,0,0,192,120);
  return canvas.toDataURL('image/jpeg',.72);
}

// A tour of the user's own camera positions, played or made into a video. It
// lives in the game panel. The caller moves the camera and hides the page.
export function createTour({canvas,phone,current,area,go,place,film,sound,resolution,snapshot,activity,environment}){
  const library=store('indomap.studio.v1',null);
  const projects=Array.isArray(library.value?.projects)&&library.value.projects.length?
    library.value.projects.map(project):[project(store('jabodetabek.tour.v1',{}).value)];
  let active=projects[library.value?.active]?library.value.active:0;
  let {name,stops,tempo,shape,way,fps,uhd,track}=projects[active];
  if(!canRender())way='live';
  const state=()=>({name,stops,tempo,shape,way,fps,uhd,track});
  const past=[],future=[];
  let scrub=null,requestingMic=false;
  let previous=structuredClone(state()),advanced=false,cursor=0,mic=null,drag=-1;
  const persist=()=>{
    projects[active]=state();
    library.set({active,projects});
  };
  function save(){
    if(JSON.stringify(previous)===JSON.stringify(state()))return;
    past.push(previous);if(past.length>40)past.shift();
    future.length=0;previous=structuredClone(state());persist();
  }
  function restore(data){
    ({name,stops,tempo,shape,way,fps,uhd,track}=structuredClone(data));
    if(!canRender())way='live';
    previous=structuredClone(state());selected=-1;cursor=0;persist();draw();
  }
  function switchTo(i){
    active=i;past.length=future.length=0;page='';restore(projects[i]);
  }
  function create(data){
    projects.push(data);switchTo(projects.length-1);
  }
  const grid=(...items)=>element('div','studio',...items);
  const path=()=>timeline(stops,tempos[tempo],matchMedia('(prefers-reduced-motion: reduce)').matches);
  function projectsPage(){
    const entries=Object.fromEntries(projects.map((p,i)=>[i,(i+1)+'. '+p.name+' · '+clock(timeline(p.stops,tempos[p.tempo]).seconds)]));
    const rows=[grid(
      field('Proyek saya',active,i=>switchTo(+i),{items:entries},true),
      field('Nama proyek',name,v=>{name=v||'Tur sendiri';save();draw();},{maxLength:60},true),
      button('plus','Proyek baru',()=>create(project({name:'Proyek '+(projects.length+1)}))),
      button('redo','Salin',()=>create(project({...state(),name:name+' (2)'}))),
      button('install','Ekspor JSON',()=>downloadProject(state()).catch(()=>toast('Ekspor gagal'))),
      button('plus','Impor JSON',()=>pickFile('.json',async file=>{
        try{const data=await loadProject(file);if(panel)create(data);}catch{toast('Proyek tidak valid atau terlalu besar');}
      })),
      button('trash','Hapus proyek',async()=>{
        if(!await ask({title:'Hapus proyek?',text:name,yes:'Hapus',danger:true}))return;
        projects.splice(active,1);if(!projects.length)projects.push(project());switchTo(0);
      }),
      button('spark','Template',()=>{page='templates';draw();})
    )];
    panel.paint('Proyek saya','Disimpan otomatis di browser ini.',[button('prev','Kembali',home)],rows);
  }
  function home(){page='';draw();}
  function templatesPage(){
    panel.paint('Template','Terapkan ke semua titik. Gunakan Urungkan untuk membatalkan.',[button('prev','Kembali',home)],
      [grid(...Object.keys(presets).map(key=>button('spark',key,()=>{
        if(!stops.length)stops=[now()];
        if(stops.length===1)stops.push({...stops[0]},{...stops[0]});
        stops=template(stops,key);
        if(key==='Vertical Shorts')shape='9:16';
        advanced=true;selected=0;save();home();
      })))]);
  }
  async function attach(blob,title){
    const id=crypto.randomUUID(),owner=active;
    try{
      if(!blob.size||blob.size>24e6)return toast('Pilih audio sampai 24 MB');
      await media(id,blob);
      if(panel&&active===owner){track={id,name:title,delay:0,fade:0,volume:1};save();draw();}
    }catch{toast('Audio gagal disimpan');}
  }
  async function narrate(){
    if(mic)return mic.stop();
    if(requestingMic)return;
    requestingMic=true;
    const owner=panel;
    try{
      const session=await microphone();
      if(panel!==owner||page!=='audio'){session.stop();return;}
      mic=session;draw();
      const blob=await session.result;
      if(mic===session){mic=null;await attach(blob,'Narasi');}
    }catch{mic=null;toast('Mikrofon tidak tersedia');}
    finally{requestingMic=false;}
    draw();
  }
  function audioPage(){
    const rows=[grid(button(mic?'pause':'film',mic?'Selesai':'Rekam narasi',narrate))];
    if(!mic){
      rows[0].append(button('plus','Impor audio',()=>pickFile('audio/*',f=>attach(f,f.name))));
      if(track){
        const setting=(label,key,max)=>field(label,track[key],v=>{track[key]=v??0;save();draw();},number(0,max));
        rows.push(grid(setting('Volume (0–1)','volume',1),setting('Mulai (detik)','delay',3600),
          setting('Pudar (detik)','fade',30),button('trash','Lepas audio',()=>{track=null;save();draw();})));
      }
    }
    panel.paint('Audio dan narasi',mic?'Sedang merekam…':track?.name||'Satu trek per proyek · maks. 24 MB',mic?[]:[button('prev','Kembali',home)],rows);
  }
  function timelineControls(){
    const line=path();
    cursor=Math.max(0,Math.min(cursor,line.seconds));
    const seek=field(clock(cursor)+' / '+clock(line.seconds),cursor,()=>{},{type:'range',min:0,max:line.seconds,step:.01},true);
    const slider=seek.lastChild;
    slider.onchange=()=>{scrub?.();scrub=null;};
    slider.oninput=()=>{
      cursor=slider.valueAsNumber;
      seek.firstChild.data=clock(cursor)+' / '+clock(line.seconds);
      if(!scrub){
        const reset=environment(),layer=previewLayer();
        scrub=()=>{reset();layer.remove();currentFrame=null;};
        scrub.show=sample=>{
          currentFrame=sample;place(sample.view);
          reset(sample.scene,sample.progress);
          layer.draw();
        };
      }
      scrub.show(line.at(cursor));
    };
    const history=(title,from,to,icon)=>{
      const b=button(icon,title,()=>{to.push(previous);restore(from.pop());});
      b.disabled=!from.length;return b;
    };
    const controls=grid(history('Urungkan',past,future,'prev'),history('Ulangi',future,past,'next'));
    if(stops.length)controls.prepend(seek,button('play','Putar dari sini',()=>play(cursor)),button('plus','Duplikat',()=>{
      if(stops.length>=maxStops)return toast('Maksimum 20 titik');
      const i=selected<0?line.at(cursor).index:selected;
      stops.splice(i+1,0,{...stops[i]});selected=i+1;save();draw();
    }));
    return controls;
  }
  function settings(s){
    return grid(...sceneControls(s,(key,v)=>{
      if(v===undefined)delete s[key];else s[key]=v;
      const top=$('gameBar').scrollTop;
      save();draw();$('gameBar').scrollTop=top;
    }),button('pin','Koordinat',()=>{
      s.subtitle=(LAT0-s.z/KY).toFixed(5)+', '+(LON0+s.x/KX).toFixed(5);save();draw();
    }),button('plus',s.logo?'Lepas logo':'Logo',()=>{
      if(s.logo){delete s.logo;save();draw();return;}
      pickFile('image/png,image/jpeg,image/webp',async file=>{
        try{
          const image=await createImageBitmap(file),logo=document.createElement('canvas');
          const k=Math.min(1,128/Math.max(image.width,image.height));
          logo.width=Math.max(1,Math.round(image.width*k));logo.height=Math.max(1,Math.round(image.height*k));
          logo.getContext('2d').drawImage(image,0,0,logo.width,logo.height);image.close();
          if(stops.includes(s)){s.logo=logo.toDataURL();save();draw();}
        }catch{toast('Gambar tidak bisa dibuka');}
      });
    }),button('pin','Nama lokasi',()=>{s.title=s.name;save();draw();}),
    button('film','Potong akhir',()=>{
      const line=path(),at=line.at(cursor);
      if(!at.rest||at.index!==selected||at.progress===0)return toast('Geser waktu ke dalam adegan ini');
      s.duration=Math.max(.5,Math.round((s.duration??(selected===stops.length-1?2.2:1.5))*at.progress*10)/10);
      save();draw();
    }));
  }

  let panel=null,page='',selected=-1,scroll=0,recorder=null,result=null,busy=false,resting=-1;
  const frame=$('tourFrame');
  function guide(){
    const ratio=shapes[shape];
    frame.hidden=!panel||!ratio||!!result;
    const f=cropFrame(size.w,size.h,ratio);
    Object.assign(frame.style,{left:f.x+'px',top:f.y+'px',width:f.w+'px',height:f.h+'px'});
  }
  addEventListener('resize',guide);

  const now=()=>({name:area().slice(0,60),...current(),thumb:snapshot(thumbnail)});
  const length=()=>clock(path().seconds);
  function drop(){
    if(result)URL.revokeObjectURL(result.url);
    result=null;
  }
  function button(name,label,action,className=''){
    const b=panel.button(label,action,className);
    icon(b,name);
    return b;
  }

  function mark(){
    if(stops.length>=maxStops)return toast('Paling banyak '+maxStops+' titik');
    stops.push(now());
    selected=-1;scroll=1e6;
    save();draw();
  }
  function strip(){
    const cards=stops.map((s,i)=>{
      const image=s.thumb?Object.assign(new Image(),{src:s.thumb,alt:''}):element('i','');
      const b=element('button','stop'+(i===selected?' on':''),image,element('b','',String(i+1)),element('span','',s.name));
      b.title=s.name;
      b.draggable=true;
      b.ondragstart=event=>{drag=i;event.dataTransfer.setData('text/plain',String(i));};
      b.ondragend=()=>{drag=-1;};
      b.ondragover=e=>e.preventDefault();
      b.ondrop=e=>{
        e.preventDefault();
        if(drag<0||drag===i)return;
        stops.splice(i,0,...stops.splice(drag,1));drag=-1;selected=i;save();draw();
      };
      b.setAttribute('aria-label','Titik '+(i+1)+', '+s.name);
      b.setAttribute('aria-pressed',i===selected);
      b.onclick=()=>{
        selected=selected===i?-1:i;
        if(selected===i){go(s);cursor=path().leave[i]-(s.duration??(i===stops.length-1?2.2:1.5))/tempos[tempo];}
        draw();
      };
      return b;
    });
    const add=button('plus','Tandai',mark,'stop add');
    add.title='Tandai tampilan sekarang';
    if(!cards.length)return element('div','strip',add);
    const list=element('div','stops',...cards);
    list.onscroll=()=>{scroll=list.scrollLeft;};
    return element('div','strip',list,add);
  }

  function draw(){
    scrub?.();scrub=null;guide();
    if(!panel)return;
    if(result)return drawResult();
    if(page==='projects')return projectsPage();
    if(page==='templates')return templatesPage();
    if(page==='audio')return audioPage();
    if(page==='video'&&stops.length)return drawVideo();
    page='';
    const enough=stops.length>0,rows=[grid(
      button('film','Rekam aktivitas',()=>{panel.leave();activity();}),
      button('sliders',advanced?'Sederhana':'Lanjutan',()=>{advanced=!advanced;draw();}),
      button('layers','Proyek saya',()=>{page='projects';draw();}),
      button('spark','Template',()=>{page='templates';draw();})),strip()];
    if(advanced)rows.push(timelineControls(),grid(button('film','Audio dan narasi',()=>{page='audio';draw();})));
    if(stops[selected]){
      const swap=d=>{
        const j=selected+d;
        [stops[selected],stops[j]]=[stops[j],stops[selected]];
        selected=j;save();draw();
      };
      const back=button('prev','Majukan',()=>swap(-1)),on=button('next','Mundurkan',()=>swap(1));
      back.disabled=!selected;on.disabled=selected===stops.length-1;
      rows.push(element('div','tools',
        button('redo','Perbarui',()=>{Object.assign(stops[selected],now());toast('Titik '+(selected+1)+' diperbarui');save();draw();}),back,on,
        button('trash','Hapus',()=>{stops.splice(selected,1);selected=-1;save();draw();},'warn')));
      if(advanced)rows.push(settings(stops[selected]));
    }else if(enough){
      const row=choice('Tempo',names,tempo,v=>{tempo=v;save();draw();});
      const clear=button('trash','',async()=>{
        if(await ask({title:'Hapus semua titik?',text:stops.length+' titik di tur ini akan dihapus dan tidak bisa dikembalikan.',yes:'Hapus semua',danger:true})){
          stops=[];save();draw();
        }
      },'clear');
      clear.title='Hapus semua titik';clear.setAttribute('aria-label',clear.title);
      row.append(clear);
      rows.push(row);
    }
    panel.paint('Editor video · '+name,stops[selected]?'Titik '+(selected+1)+' · geser peta, lalu tekan Perbarui':
      enough?stops.length+' titik · '+length():
      'Arahkan peta ke tempat pertama, lalu tekan Tandai',
    enough?[button('play','Putar',()=>play()),button('film','Buat video',()=>{selected=-1;page='video';draw();},'main')]:[],rows);
    const list=document.querySelector('.stops'),card=list?.children[selected];
    if(!list)return;
    list.scrollLeft=scroll;
    // Keep the chosen stop in sight after it moves.
    if(card)list.scrollLeft=Math.max(card.offsetLeft+card.offsetWidth+8-list.offsetLeft-list.clientWidth,Math.min(list.scrollLeft,card.offsetLeft-list.offsetLeft-16));
  }

  function drawVideo(){
    const set=change=>v=>{change(v);save();draw();};
    const card=(value,title,note,able)=>{
      const b=element('button','way'+(way===value?' on':''),element('b','',title),element('small','',able?note:'Belum didukung browser ini'));
      icon(b,value==='render'?'spark':'film');
      b.disabled=!able;
      b.setAttribute('aria-pressed',way===value);
      b.onclick=()=>set(v=>{way=v;})(value);
      return b;
    };
    const rows=[element('div','ways',
      card('render','Render halus','MP4 hingga 4K. Audio proyek jika AAC tersedia.',canRender()),
      card('live','Rekam langsung','Selesai seketika, dengan suara kota. Kelancaran mengikuti layar.',canRecord())),
    choice('Bentuk',Object.fromEntries(Object.keys(shapes).map(k=>[k,k])),shape,set(v=>{shape=v;}))];
    if(way==='render')rows.push(choice('Gerakan',{30:'30 fps',60:'60 fps'},fps,set(v=>{fps=v;})));
    if(way==='render')rows.push(choice('Resolusi',{hd:'Full HD',uhd:'4K'},uhd?'uhd':'hd',set(v=>{uhd=v==='uhd';})));
    panel.paint('Buat video',stops.length+' titik · '+length(),[
      button('prev','Kembali',()=>{page='';draw();}),
      button('film',way==='render'?'Mulai render':'Mulai rekam',()=>way==='render'?render():record(),'main')],rows);
  }

  function drawResult(){
    const back=button('prev','Kembali',async()=>{
      if(await ask({title:'Tutup video ini?',text:'Kalau belum disimpan, video ini akan hilang.',yes:'Tutup video',no:'Belum'})){drop();draw();}
    });
    panel.paint('Video siap',...videoPreview(result,button,back));
  }

  // Fly along the stops. begin() makes the recorder when the first place is
  // ready, and title() names the progress.
  // A themed tour brings its own stops, a longer rest and a reason to hold still.
  let currentFrame,previousFrame;
  const caption=ctx=>overlay(ctx,currentFrame);
  function previewLayer(){
    const layer=element('canvas','');
    layer.id='movieText';document.body.append(layer);
    const ctx=layer.getContext('2d');
    return {draw(){
      const f=cropFrame(size.w,size.h,shapes[shape]||size.w/size.h);
      if(layer.width!==Math.round(f.w)||layer.height!==Math.round(f.h)){
        layer.width=Math.round(f.w);layer.height=Math.round(f.h);
      }else ctx.clearRect(0,0,layer.width,layer.height);
      layer.style.left=f.x+'px';layer.style.top=f.y+'px';caption(ctx);
    },remove:()=>layer.remove()};
  }
  function run({rows=stops,start=0,buffer,rest,hold,control,wait,stop,begin,title,done}){
    const own=rows===stops;
    const line=timeline(rows,own?tempos[tempo]:1,matchMedia('(prefers-reduced-motion: reduce)').matches,rest);
    let time=-wait,failed=false,awake=null,monitor=null;
    const logos=rows.map(s=>{
      if(s.logo){const image=new Image();image.src=s.logo;return image;}
    });
    const apply=own?environment():null,layer=own&&!begin?previewLayer():null;
    busy=true;
    // A phone that turns its screen off would stop the video.
    if(begin||!own)navigator.wakeLock?.request('screen').then(lock=>{if(busy)awake=lock;else lock.release();}).catch(()=>{});
    if(control)control.skip=()=>{time=line.leave[line.at(start+Math.max(0,time)).index];};
    place(line.at(start).view);
    film({
      stop,
      step(dt){
        const still=line.at(start+Math.max(0,time)).rest;
        if(!hold?.(still))time+=dt;
        if(failed||recorder?.failed||start+time>=line.seconds)return '';
        const frame=line.at(start+Math.max(0,time)),{index,view,rest}=frame;
        place(view);
        if(own){
          currentFrame=frame;frame.logo=logos[index];
          if(!rest&&frame.scene.transition==='dissolve')frame.previous=previousFrame;
          apply(rest||frame.previous?frame.scene:rows[index-1],rest?frame.progress:frame.previous?0:1,rest);
          layer?.draw();
          if(buffer&&!monitor&&time>=0)monitor=listen(buffer,start);
        }
        resting=own&&rest&&time>0?index:-1;
        if(begin&&time>=0&&!recorder){
          try{recorder=begin();}
          catch(e){console.warn(e);failed=true;return '';}
        }
        return title(Math.max(0,time)/line.seconds,index+1+'/'+rows.length+' '+rows[index].name,index,rest);
      },
      async end(){
        apply?.();layer?.remove();monitor?.stop();currentFrame=previousFrame=null;
        const r=recorder;
        recorder=null;resting=-1;api.clip=null;
        try{
          if(failed)throw Error('Perekam tidak bisa dimulai');
          if(!r)return;
          const blob=await r.stop();
          const file=new File([blob],'tur-indomap-'+new Date().toISOString().slice(0,19).replace(/\D/g,'')+
            (blob.type==='video/mp4'?'.mp4':'.webm'),{type:blob.type});
          drop();
          result={file,url:URL.createObjectURL(blob),seconds:r.seconds,width:r.width,height:r.height};
        }catch(e){
          console.warn(e);
          toast(e.message?.startsWith('Video terlalu besar')?e.message:'Video gagal dibuat. Coba lagi.');
        }finally{busy=false;awake?.release().catch(()=>{});done?.();if(own){save();draw();}}
      }
    });
  }
  // Keep the exported settings tied to the panel that requested the encoder.
  function preparing(){
    const owner=panel,version=previous,screen=page;
    return ()=>panel===owner&&version===previous&&screen===page;
  }
  async function play(start=0){
    if(busy)return;
    const ready=preparing();
    busy=true;
    try{
      const buffer=track?await soundtrack(track,path().seconds):null;
      if(!ready()){busy=false;return;}
      run({buffer,start:start>=path().seconds?0:start,wait:.7,stop:'Berhenti',title:(part,label)=>'Tur · '+label});
    }catch{busy=false;toast('Audio tidak dapat diputar. Periksa berkas dan waktu mulai.');}
  }
  async function record(){
    if(busy)return;
    const ready=preparing();
    busy=true;
    let createRecorder,buffer;
    try{
      ({createRecorder}=await import('./recorder.js'));
      if(track)buffer=await soundtrack(track,path().seconds);
      if(!ready())return;
    }
    catch{return toast('Perekam belum tersedia. Periksa koneksi dan coba lagi.');}
    finally{busy=false;}
    // Give the first place time to load before the video begins.
    run({wait:2.6,stop:'Selesai',begin:()=>{
      const mix=listen(buffer,0,sound(),true);
      try{return createRecorder(canvas,shapes[shape],mix,{caption});}
      catch(e){mix?.stop();throw e;}
    },
      title:(part,label)=>recorder?'● Merekam '+clock(recorder.seconds)+' · '+label:'Menyiapkan rekaman…'});
  }
  async function render(){
    if(busy)return;
    const ready=preparing();
    busy=true;
    let maker=null;
    toast('Menyiapkan render…');
    try{
      const {createRenderer}=await import('./recorder.js');
      const audio=track?await aac(await soundtrack(track,path().seconds)):null;
      maker=await createRenderer(canvas,shapes[shape],+fps,phone,{uhd,audio,caption});
    }catch(e){
      console.warn(e);busy=false;
      return toast(track?'Render audio gagal. Coba Rekam langsung.':'Render gagal. Coba Full HD.');
    }
    busy=false;
    if(!maker)return toast(uhd?'4K tidak tersedia untuk layar ini. Pilih Full HD.':'Browser ini belum bisa merender. Pilih Rekam langsung.');
    if(!ready()){maker.cancel();return;}
    if(!maker.sharp)toast('Pengode video di browser ini kurang tajam. Chrome atau Edge memberi hasil lebih baik.');
    resolution(maker.scale);
    api.clip=maker;
    let started=0;
    run({wait:.5,stop:'Selesai',begin:()=>{started=performance.now();return maker;},done(){maker.cancel();resolution(0);},
      title(part){
        const left=(performance.now()-started)/1000*(1/part-1);
        return 'Merender '+Math.floor(part*100)+'%'+(part>.04?' · sisa '+(left<60?Math.ceil(left/5)*5+' detik':Math.ceil(left/60)+' menit'):'');
      }});
  }
  function follow(rows,{rest,control,wait,title,done}){
    if(!busy)run({rows,rest,control,hold:still=>wait(still),wait:.7,stop:'Keluar',done,title:(part,label,index,resting)=>title(index,resting)});
  }
  const api={
    follow,activity,
    // Set while frames are made one by one. The main loop then follows its pace.
    clip:null,
    open(tools){panel=tools;selected=-1;page='';draw();},
    close(){scrub?.();scrub=null;mic?.stop();mic=null;panel=null;drop();guide();},
    // A finished video is only in memory until the user saves it.
    get unsaved(){return !!result;},
    capture(){
      if(currentFrame?.rest&&stops[currentFrame.index+1]?.transition==='dissolve'){
        const f=cropFrame(canvas.width,canvas.height,shapes[shape]);
        previousFrame??=document.createElement('canvas');
        if(previousFrame.width!==Math.round(f.w)||previousFrame.height!==Math.round(f.h)){
          previousFrame.width=Math.round(f.w);previousFrame.height=Math.round(f.h);
        }
        previousFrame.getContext('2d').drawImage(canvas,f.x,f.y,f.w,f.h,0,0,previousFrame.width,previousFrame.height);
      }
      recorder?.frame();
      if(stops[resting]&&!stops[resting].thumb)stops[resting].thumb=thumbnail(canvas);
    }
  };
  return api;
}

export function videoPreview(result,button,back){
  const {file,url,seconds,width,height}=result;
  const video=document.createElement('video');
  Object.assign(video,{src:url,controls:true,loop:true,muted:true,autoplay:true,playsInline:true});
  video.setAttribute('aria-label','Pratinjau video');
  const attribution='© OpenStreetMap contributors · openstreetmap.org/copyright · Overture Maps · OpenFreeMap';
  const credit=document.createElement('small');
  credit.textContent=attribution;
  const actions=[back];
  let share=false;
  try{share=!!navigator.canShare?.({files:[file]});}catch{}
  if(share)actions.push(button('share','Bagikan',()=>navigator.share({files:[file],text:attribution}).catch(e=>{
    if(e.name!=='AbortError')toast('Video belum bisa dibagikan. Simpan dulu.');
  })));
  actions.push(button('install','Simpan video',()=>{
    const a=document.createElement('a');
    a.href=url;a.download=file.name;
    a.click();
    toast('Video disimpan');
  },'main'));
  const name=file.name.split('.').pop().toUpperCase();
  return [clock(seconds)+' · '+width+' × '+height+' · '+(file.size/1e6).toFixed(1).replace('.',',')+' MB · '+name,actions,[video,credit]];
}
