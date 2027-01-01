import { gradient, heightAt } from './relief.js';
import { view } from './view-size.js';
import { label } from './icons.js';
import * as THREE from 'three';
import {samplePath,elevation} from './transit.js';

const $=id=>document.getElementById(id), clamp=THREE.MathUtils.clamp;
const tour=[
  ['Monas',-884,-640,340,48,25,62],['Bundaran HI',-1370,1480,600,45,35,53],
  ['Gelora Bung Karno',-3601,4134,515,27,38,12],['Jakarta International Stadium',2772,-6199,442,25,42,28],
  ['Kota Tua',-2418,-5080,590,31,48,10],['Kebun Raya Bogor',-4042,45630,1380,26,50,5]
];
const key='jabodetabek.favorites.v1';
export function favoriteList(raw){
  try{
    return JSON.parse(raw).filter(v=>typeof v?.name==='string'&&[v.pos,v.tgt].every(a=>
      Array.isArray(a)&&a.length===3&&a.every(n=>Number.isFinite(n)&&Math.abs(n)<5000000)));
  }catch{return [];}
}

export function cabPosition(run,scale){
  // The cab is the nose of the first carriage and turns with it.
  const d=run.dir, first=(run.cars.length-1)*run.spacing/2, nose=run.spacing*.5+.55;
  const p=samplePath(run.path,run.distance+d*first,{});
  const x=p.x+d*(p.dx*nose-p.dn*2.05),n=p.n+d*(p.dn*nose+p.dx*2.05);
  return {x,y:elevation(run.route,x,n,scale)+2.65,z:-n,dx:d*p.dx,dz:-d*p.dn};
}

// Slide along walls. A streamed block can arrive around an existing walker,
// so allow them to leave instead of locking input until the next flight.
export function walkStep(eye,dx,dz,solid){
  const {x,z}=eye;
  if(!dx&&!dz)return 0;
  const inside=solid(x,z);
  if(dx&&(inside||!solid(x+dx,z)))eye.x+=dx;
  if(dz&&(inside||!solid(eye.x,z+dz)))eye.z+=dz;
  return Math.hypot(eye.x-x,eye.z-z);
}

// A rural tile may have buildings but no mapped footpaths. Prefer an open
// approach with enough room for the near plane and a view back at the target.
export function openApproach(x,z,solid){
  if(!solid(x,z))return null;
  for(let radius=4;radius<=48;radius+=3){
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8,u=x+Math.sin(a)*radius,v=z+Math.cos(a)*radius;
      if(!solid(u,v)&&!solid(u+1,v)&&!solid(u-1,v)&&!solid(u,v+1)&&!solid(u,v-1))
        return {x:u,z:v,yaw:Math.atan2(x-u,v-z)};
    }
  }
  return null;
}

export function clearHeading(eye,yaw,solid){
  let best=yaw,score=-1;
  for(const turn of [0,1,-1,2,-2,3,-3,4]){
    const angle=yaw+turn*Math.PI/4;
    let distance=1;
    while(distance<=18&&!solid(eye.x+Math.sin(angle)*distance,eye.z-Math.cos(angle)*distance))distance+=2;
    if(distance>=13)return angle;
    if(distance>score){score=distance;best=angle;}
  }
  return best;
}

// Pull the chase camera in immediately at a wall, ease it back out afterwards.
export function chaseDistance(v,heading,limit,previous,dt,solid,terrain=heightAt){
  let reach=limit;
  const base=terrain(v.x,v.z);
  for(let i=1;i<=Math.ceil(limit);i++){
    const d=Math.min(limit,i),x=v.x-d*heading.x,z=v.z-d*heading.z;
    const clearance=v.y+d*.57+base-terrain(x,z);
    if(clearance<.6||solid(x,z,clearance-.4)){reach=Math.max(.4,d-1);break;}
  }
  return Math.min(reach,previous+(limit-previous)*(1-Math.exp(-4*dt)));
}

export function explorer(camera,controls,canvas,transit,traffic,vista,move,cancel,scale,walkStart,solid){
  const lens=new THREE.PerspectiveCamera(70,1,.26,740);
  const panel=$('explorePanel'),form=$('saveView'),keys=new Set(),touches=new Map();
  const eye=new THREE.Vector3(),forward=new THREE.Vector3(),delta=new THREE.Vector3();
  const heading=new THREE.Vector3();
  let sway=0,slope=0,arm=9;
  let reel=null;
  let mode='',yaw=0,pitch=0,drag,step=0,run,elapsed=0,index=0,items=[];
  try{items=favoriteList(localStorage.getItem(key));}catch{}
  function open(show,message=''){
    panel.hidden=!show;$('explore').setAttribute('aria-expanded',show);
    $('exploreNote').textContent=message;
    form.elements[0].placeholder='Favorit · '+$('area').textContent;
  }
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  $('explore').onclick=e=>{open(panel.hidden);if(!panel.hidden&&!e.detail)$('closeExplore').focus();};
  $('closeExplore').onclick=()=>{open(false);$('explore').focus();};
  document.addEventListener('pointerdown',e=>{
    if(!panel.hidden && !e.target.closest?.('#coverageDialog') && !panel.contains(e.target)&&!$('explore').contains(e.target))open(false);
  });
  function save(){
    try{localStorage.setItem(key,JSON.stringify(items));}
    catch{$('exploreNote').textContent='Favorit hanya tersedia selama sesi ini.';}
    list();
  }
  function list(){
    $('favorites').replaceChildren();
    items.forEach((item,i)=>{
      const row=document.createElement('div'),go=document.createElement('button'),remove=document.createElement('button');
      label(go,item.name,'pin');label(remove,'','close');remove.setAttribute('aria-label','Hapus '+item.name);
      go.onclick=()=>{open(false);move({pos:new THREE.Vector3(...item.pos),tgt:new THREE.Vector3(...item.tgt)});};
      remove.onclick=()=>{items.splice(i,1);save();};
      row.append(go,remove);$('favorites').append(row);
    });
  }
  list();
  form.onsubmit=e=>{
    e.preventDefault();
    const field=form.elements[0];
    items.push({name:field.value.trim()||$('area').textContent,pos:camera.position.toArray(),tgt:controls.target.toArray()});
    field.value='';save();
  };
  function exit(note){
    if(!mode)return;
    mode='';delete document.body.dataset.ride;
    $('ride').hidden=$('pilot').hidden=$('windscreen').hidden=true;
    $('windscreen').classList.remove('tunnel');
    controls.enabled=true;keys.clear();touches.clear();drag=null;traffic.follow=null;
    cancel();
    if(note)open(true,note);
    const ended=reel?.end;
    reel=null;
    label($('stopRide'),'Keluar');
    ended?.();
  }
  // Hand the camera to a tour. step() moves it and returns the title, or nothing
  // when the tour is over.
  function film(next){
    exit();
    transit.track(null);cancel();open(false);
    reel=next;mode='film';
    document.body.dataset.ride=mode;
    controls.enabled=false;
    $('ride').hidden=false;
    label($('stopRide'),next.stop);
  }
  // A game moves the camera itself. step() returns the pose, or nothing at the end.
  function arcade(next){
    exit();
    transit.track(null);cancel();open(false);
    reel=next;mode='arcade';
    document.body.dataset.ride=mode;
    controls.enabled=false;
  }
  $('stopRide').onclick=()=>exit();
  function visit(){
    const [name,...values]=tour[index];
    $('rideName').textContent='Tur · '+name;
    move(vista(...values));
    index=(index+1)%tour.length;
  }
  function start(button){
    const type=button.dataset.view;
    if(type==='cab'){
      const train=s=>s.cars&&transit.active(s.route);
      const tracked=transit.state.tracked;
      run=tracked&&train(tracked)?tracked:null;
      if(!run){
        let best=Infinity;
        for(const s of transit.running)if(train(s)){
          const p=cabPosition(s,scale());
          const score=Math.hypot(p.x-controls.target.x,p.z-controls.target.z)+(s.stopped?3000:0);
          if(score<best){best=score;run=s;}
        }
      }
      if(!run)return open(true,'Tidak ada kereta yang beroperasi. Pilih jam operasional atau ubah filter Transport.');
    }
    transit.track(null);cancel();open(false);
    mode=type;elapsed=step=index=0;
    heading.set(0,0,0);arm=9;sway=slope=0;
    document.body.dataset.ride=mode;
    controls.enabled=false;
    $('ride').hidden=false;
    $('rideName').textContent=button.textContent;
    $('windscreen').hidden=mode!=='cab';
    if(mode==='tour'){visit();return;}
    camera.getWorldDirection(forward);
    yaw=Math.atan2(forward.x,-forward.z);
    pitch=mode==='drone'?-.45:-.045;
    eye.copy(controls.target);eye.y=mode==='drone'?Math.max(55,eye.y+55):2.87;
    if(mode==='walk'){
      lens.fov=70;
      const path=walkStart(controls.target);
      if(path){
        if(path.d>8)yaw=Math.atan2(eye.x-path.x,path.z-eye.z);
        pitch=path.pitch??pitch;
        eye.set(path.x,eye.y,path.z);
      }
      const approach=openApproach(eye.x,eye.z,solid);
      if(approach){
        eye.set(approach.x,eye.y,approach.z);
        yaw=approach.yaw;
        pitch=.13;
      }
      if(!path||approach)yaw=clearHeading(eye,yaw,solid);
    }
    if(mode==='walk'||mode==='drone'){
      $('pilot').hidden=false;
      $('rideName').textContent+=' · Geser untuk melihat';
    }else if(mode!=='cab')traffic.follow={moto:mode==='moto',last:null};
  }
  for(const button of $('modesCamera').children)button.onclick=()=>start(button);
  addEventListener('keydown',e=>{
    if(e.code==='Escape'){
      // A game pauses first. Leaving is a choice in its own menu.
      if(mode==='arcade'&&reel.escape){e.preventDefault();reel.escape();return;}
      // Leave the panel behind a tour open.
      if(mode==='film'||mode==='arcade')e.preventDefault();
      const restore=!panel.hidden||!!mode;
      exit();open(false);
      if(restore)$('explore').focus({preventScroll:true});
      return;}
    if(mode==='walk'&&['ShiftLeft','ShiftRight','Space'].includes(e.code)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
      if(e.code==='Space'&&e.target.closest?.('input,button,textarea,select'))return;
      keys.add(e.code);
      if(e.code==='Space')e.preventDefault();
      return;
    }
    if(!mode||mode==='arcade'||e.ctrlKey||e.metaKey||e.altKey||!/^Key[WASDQE]$/.test(e.code))return;
    keys.add(e.code);e.preventDefault();
  });
  addEventListener('keyup',e=>keys.delete(e.code));
  addEventListener('blur',()=>{keys.clear();touches.clear();});
  for(const b of $('pilot').children){
    const press=e=>{
      const key=document.elementFromPoint(e.clientX,e.clientY)?.closest('#pilot button')?.dataset.key;
      if(key)touches.set(e.pointerId,key);
      else touches.delete(e.pointerId);
    };
    b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press(e);};
    b.onpointermove=e=>{if(b.hasPointerCapture(e.pointerId))press(e);};
    b.onlostpointercapture=e=>touches.delete(e.pointerId);
  }
  canvas.addEventListener('pointerdown',e=>{
    if(mode!=='walk'&&mode!=='drone')return;
    canvas.setPointerCapture(e.pointerId);drag=e;
  });
  canvas.addEventListener('lostpointercapture',()=>drag=null);
  canvas.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.pointerId)return;
    yaw+=(e.clientX-drag.clientX)*view.zoom*.005;
    pitch=clamp(pitch-(e.clientY-drag.clientY)*view.zoom*.005,-1.48,1.4);
    drag=e;
  });
  function update(dt){
    if(!mode)return;
    elapsed+=dt;
    if(mode==='film'){
      const title=reel.step(dt);
      if(!title)exit();
      else if($('rideName').textContent!==title)$('rideName').textContent=title;
      return;
    }
    if(mode==='tour'){
      if(elapsed>=7){elapsed=0;visit();}
      else if(!motion.matches&&elapsed>1.65)camera.position.sub(controls.target).applyAxisAngle(camera.up,dt*.14).add(controls.target);
      return;
    }
    let far=0;
    if(mode==='arcade'){
      const pose=reel.step(dt,lens);
      if(!pose)return exit();
      eye.copy(pose.eye);forward.copy(pose.forward);far=pose.far;
    }else if(mode==='cab'){
      if(!transit.running.includes(run))return exit('Perjalanan kereta selesai.');
      const p=cabPosition(run,scale());
      $('windscreen').classList.toggle('tunnel',p.y<3);
      if(p.y<3)$('windscreen').style.setProperty('--travel',(run.distance%12)/12+'');
      eye.set(p.x,p.y,p.z);
      forward.set(p.dx,gradient(p.x,p.z,p.dx,p.dz,run.route.mode==='kai')-.053,p.dz);
      const speed=Math.round(run.speed??0);
      const dash=run.route.mode.toUpperCase()+'  •  '+(run.stopped?'Berhenti':speed?speed+' km/jam':'Dalam perjalanan');
      if($('cabDash').textContent!==dash)$('cabDash').textContent=dash;
    }else if(traffic.follow){
      const v=traffic.follow.last;
      if(!v){
        if(elapsed>2)exit('Kendaraan tidak terlihat. Dekati jalan yang ramai dan periksa kepadatan.');
        return;
      }
      if(v.missed>30)return exit('Kendaraan sudah keluar dari ruas jalan.');
      const limit=mode==='moto'?5.7:8.2;
      delta.set(v.dx,0,v.dz);
      if(heading.dot(delta)<=0)heading.copy(delta);
      else heading.lerp(delta,1-Math.exp(-dt*9)).normalize();
      const gap=arm=chaseDistance(v,heading,limit,motion.matches?limit:arm,dt,solid);
      const x=v.x-gap*heading.x,z=v.z-gap*heading.z;
      eye.set(x,Math.max(2.9,v.y+gap*.57+heightAt(v.x,v.z)-heightAt(x,z)),z);
      forward.set(heading.x,gradient(v.x,v.z,v.dx,v.dz)-.32,heading.z);
    }else{
      const down=code=>{
        if(keys.has(code))return 1;
        for(const key of touches.values())if(key===code)return 1;
        return 0;
      };
      const axis=(a,b)=>down('Key'+a)-down('Key'+b);
      const focus=mode==='walk'&&down('Space');
      const speed=mode==='walk'?(focus ? .85 : down('ShiftLeft')||down('ShiftRight') ? 3.65 : 2.3):42;
      if(mode==='walk')lens.fov+=((focus?43:70)-lens.fov)*(motion.matches?1:1-Math.exp(-dt*12));
      const d=Math.min(dt,.1)*speed;
      const f=axis('W','S'),r=axis('D','A');
      const stride=d/Math.max(1,Math.hypot(f,r));
      const dx=stride*(f*Math.sin(yaw)+r*Math.cos(yaw)),dz=stride*(-f*Math.cos(yaw)+r*Math.sin(yaw));
      if(mode==='drone'){
        const target=clamp(eye.y+d*axis('E','Q'),2.9,950);
        // Substeps prevent crossing a narrow wall during slow frames.
        const steps=Math.max(1,Math.ceil(d));
        for(let i=0;i<steps;i++){
          const h=eye.y+(target-eye.y)/(steps-i);
          if(h>eye.y||!solid(eye.x,eye.z,h-.45))eye.y=h;
          if(!solid(eye.x+dx/steps,eye.z+dz/steps,eye.y-.45)){
            eye.x+=dx/steps;eye.z+=dz/steps;
          }
        }
      }
      else{
        const moved=walkStep(eye,dx,dz,solid);
        step+=moved;
        const ease=1-Math.exp(-dt*8);
        sway+=((moved&&!motion.matches?1:0)-sway)*ease;
        // lookFrom already puts the local ground at zero. Follow the grade
        // with the gaze without adding the elevation twice.
        slope+=(clamp(gradient(eye.x,eye.z,Math.sin(yaw),-Math.cos(yaw)),-.38,.38)-slope)*ease;
        eye.y=2.87+sway*(.035*Math.sin(step*7.2)+.012*Math.sin(step*3.6));
      }
      forward.set(Math.sin(yaw),Math.tan(pitch)+slope,-Math.cos(yaw));
    }
    lens.position.copy(eye);
    lens.lookAt(delta.copy(eye).add(forward));
    if(!far&&mode!=='walk')lens.fov=70;
    lens.far=far||(mode==='drone'?Math.max(1100,eye.y*3):740);
    lens.aspect=camera.aspect;lens.updateProjectionMatrix();
    delta.set(eye.x,0,eye.z).sub(controls.target);
    camera.position.add(delta);controls.target.add(delta);
    return lens;
  }
  function add(name,{pos,tgt}){
    items.push({name:name.slice(0,60),pos:pos.toArray(),tgt:tgt.toArray()});
    save();
  }
  return {update,exit,add,film,arcade,close:()=>open(false),get mode(){return mode;}};
}
