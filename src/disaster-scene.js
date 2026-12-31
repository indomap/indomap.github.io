import {G} from './shaders.js';
import {heightAt,summits} from './relief.js';
import {advance,approach,blocked,escape,nearbyRoofs} from './disaster-model.js';
import {effects} from './disaster-effects.js';

const presets={
  flood:['Banjir|Flood',-884,-640,240,'Monas'],
  quake:['Gempa|Quake',-2280,-610,220,'Jakarta'],
  wave:['Tsunami|Tsunami',540,-6400,540,'Ancol'],
  eruption:['Erupsi|Eruption',677080,194641,860,'Bromo'],
  fire:['Kebakaran|Fire',-2280,-610,160,'Jakarta']
};

const notes={
  flood:'Air naik lebih cepat saat hujan. Bandingkan jalan rendah dengan dataran tinggi.|Rain accelerates rising water. Compare low streets with high ground.',
  wave:'Atur arah dari laut ke darat. Amati puncak gelombang dan genangan di belakangnya.|Aim inland from the sea. Watch the crest and the water behind it.',
  quake:'Amati perubahan fasad dan puing di dekat pusat guncangan.|Look for damaged facades and debris near the centre of shaking.',
  eruption:'Pilih kawah. Aliran lava mengikuti kemiringan medan, asap terbawa angin.|Choose a crater. Lava follows the terrain and wind carries the plume.',
  fire:'Pilih kawasan gedung. Angin mempercepat penjalaran api, hujan memperlambatnya.|Choose a built-up area. Wind speeds up fire spread and rain slows it.'
};

function fireEngine(actors,road,time){
  const {x,z,u,v,length}=road;
  const dist=5+length*Math.max(0,1-time/9);
  const angle=Math.atan2(-v,u);
  const part=(a,y,b,w,h,d,color,light=false)=>actors[light?'light':'box'](
    x+u*(a-dist)-v*b,y,z+v*(a-dist)+u*b,angle,w,h,d,color);
  part(-1,1.38,0,5,2,2.36,0xcb2017);
  part(2.6,1.5,0,2,2.3,2.3,0xe22312);
  part(2.7,2,0,2,.74,2.35,0x274050);
  part(-1,1.3,0,4,1.1,2.41,0xe0dfda);
  for(const side of [-1,1]){
    part(-.7,2.5,side*.44,5.8,.15,.16,0xe4e1de);
    part(2.5,2.8,side*.6,.5,.32,.57,Math.sin(time*14)*side>0?0xff3520:0x4769ff,true);
    for(const axle of [-2.2,2.3])part(axle,.47,side*1.06,.95,.91,.35,0x232727);
  }
}

export function createDisaster({lesson,world,buildings,tiles,scale,paint,button,move,vista,target}){
  const en=document.documentElement.lang==='en',t=s=>s.split('|')[+en]??s;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn=(name,fn,style='')=>button(t(name),fn,style);
  let active,visual,kind,point,radius,power=1,speed=1,heading=0,follow=false,waiting=false;
  function clear(){
    visual?.dispose();visual=active=null;
    G.uDrillDamage.value.set(0,0,0,0);
    follow=waiting=false;
  }
  function menu(){
    clear();
    paint(t('Simulasi bencana 3D|3D disaster simulation'),
      t('Adegan rekaan, tanpa data peringatan atau prediksi. Pilih skenario.|Fictional scenes. No live alerts or forecasts. Choose a scenario.'),[btn('Latihan evakuasi 2D · Ruang Belajar|2D evacuation drills · Learning room',lesson)],
      Object.entries(presets).map(([id,[name,,,size]])=>btn(name,()=>{
        kind=id;radius=size;heading=0;power=speed=1;settings();
      },id==='fire'?'wide':'')));
  }
  function field(name,choices,value,change){
    const label=document.createElement('label'),select=document.createElement('select');
    label.append(t(name),select);
    for(const [n,text] of choices)select.add(new Option(t(text),n));
    select.value=value;
    select.onchange=()=>change(+select.value);
    return label;
  }
  const title=()=>t('Simulasi 3D · |3D drill · ')+t(presets[kind][0]);
  function settings(){
    clear();
    const [,x,z,size,name]=presets[kind];
    const fields=[
      field('Radius|Radius',[.5,1,2].map(k=>[size*k,size*k+' m']),radius,v=>radius=v),
      field('Intensitas|Intensity',[[.6,'Rendah|Low'],[1,'Sedang|Medium'],[1.4,'Tinggi|High']],power,v=>power=v)
    ];
    if(kind==='wave')fields.push(field('Gerak gelombang|Wave direction',[[0,'Selatan|South'],[90,'Timur|East'],[180,'Utara|North'],[270,'Barat|West']],heading,v=>heading=v));
    paint(title(),t(notes[kind])+' '+t('Geser peta hingga lokasi berada di tengah, atau pilih contoh. Efek hanya ilustrasi.|Pan to centre a location or choose an example. Effects are illustrative.'),
      [btn('Kembali|Back',menu),btn('Tengah peta|Map centre',()=>start(target())),btn('Contoh '+name+'|Example '+name,()=>start({x,z}),'main')],fields);
  }
  function focus(){
    const y=kind==='eruption'?Math.max(0,summits.height(point.x,point.z)-heightAt(point.x,point.z))+radius*.18:kind==='fire'?32:12;
    move(vista(point.x,point.z,radius*(kind==='eruption'?1.85:1.48),kind==='wave'?15:36,kind==='eruption'?32:44,y,false));
  }
  function start({x,z}){
    clear();point={x,z};
    const angle=heading*Math.PI/180;
    const s=active={kind,x,z,radius,power,speed,dx:Math.sin(angle),dz:Math.cos(angle),
      paused:calm,time:0,progress:0,wind:1,runners:new WeakMap(),fires:[],
      closed:(a,b,h)=>blocked(s,a,b,h,heightAt),
      evacuate:(p,pose,r)=>escape(s,p,pose,r),
      respond(actors,paths){
        if(kind!=='fire'||!s.fires.length)return;
        s.road??=approach(paths,s.fires[0]);
        if(s.road)fireEngine(actors,s.road,s.time);
      }};
    visual=effects(world,s,scale);
    focus();controls();
  }
  function controls(){
    const s=active;
    s.last=null;
    paint(title(),t('Rekaan · Kamera bebas|Fictional · Free camera'),[
      btn('Atur|Setup',settings),
      btn(s.paused?'Putar|Play':'Jeda|Pause',()=>{s.paused=!s.paused;controls();},'main'),
      btn(speed+'×',()=>{s.speed=speed=speed===4?1:speed*2;controls();}),
      btn('Reset|Reset',menu)
    ],[btn('Fokus|Focus',focus),btn(follow?'Lepas kamera|Free camera':'Ikuti|Follow',()=>{follow=!follow;s.nextFocus=0;controls();},follow?'on':'')]);
  }
  function update(dt,rain,wind){
    const s=active;
    if(!s)return;
    if(kind==='fire'&&!s.roofs?.length){
      s.check=(s.check??0)-dt;
      if(s.check<=0){
        s.roofs=nearbyRoofs(s,buildings,tiles());s.check=1.5;
        waiting=!s.roofs.length;
      }
      if(waiting){
        if(s.last==='wait')return;
        s.last='wait';
        document.getElementById('gameText').textContent=t('Menunggu gedung. Jika area kosong, pilih lokasi lain lewat Atur.|Waiting for buildings. If empty, choose another location in Setup.');
        return;
      }
    }
    advance(s,dt,rain,wind);
    if(kind==='fire'){
      const count=Math.min(16,s.roofs.length,1+Math.floor(s.progress*14*power));
      if(s.fires.length!==count)s.fires=s.roofs.slice(0,count);
    }
    if(kind==='quake')G.uDrillDamage.value.set(s.x,s.z,radius,Math.min(1,s.time/5)*power*.7);
    visual.draw();
    if(follow&&!s.paused&&s.time>=(s.nextFocus??0)){
      const f=s.fires.at(-1),d=radius*(s.progress*2-1);
      const x=f?.x??s.x+(kind==='wave'?s.dx*d:Math.cos(s.time*.17)*radius*.13);
      const z=f?.z??s.z+(kind==='wave'?s.dz*d:Math.sin(s.time*.17)*radius*.13);
      move(vista(x,z,radius*(kind==='eruption'?1.8:1.1),s.time*4+32,37,
        f?f.h*scale():kind==='eruption'?Math.max(0,summits.height(x,z)-heightAt(x,z))+radius*.2:10,false));
      s.nextFocus=s.time+3*speed;
    }
    const sec=Math.floor(s.time);
    if(s.last!==sec){
      s.last=sec;
      document.getElementById('gameText').textContent=t('Rekaan|Fictional')+' · '+radius+' m · '+sec+' s'+
        (kind==='fire'?' · '+s.fires.length+t(' gedung| buildings'):'');
    }
    return s;
  }
  return {menu,update,close:clear,shake(){
    const s=active;
    return s&&kind==='quake'&&!calm&&!s.paused?Math.sin(s.time*37)*Math.max(0,1-s.time/10)*power*1.2:0;
  }};
}
