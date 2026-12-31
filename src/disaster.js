// Fictional 21 × 11 training grid. Distances and ticks have no real-world scale.
const sleman='https://simantab.slemankab.go.id/edukasi';
const bmkg='https://content.bmkg.go.id/wp-content/uploads/Petunjuk-keselamatan-gembabumi-tsunami_171024.pdf';
const distance=(x,y,a,b)=>Math.hypot(x-a,y-b);
export const scenarios=[
  {
    name:'Banjir|Flood',color:'#1675b7',source:sleman,
    prompt:'Air naik dari barat dan selatan. Cari pos di dataran tinggi.|Water rises from the west and south. Find high ground.',
    note:'Hindari arus banjir dan ikuti arahan evakuasi petugas.|Avoid flood currents and follow official evacuation instructions.',
    // The lower of two fictional slopes determines local elevation.
    affected:(x,y,t)=>Math.min(x,10-y)<1+t*.5
  },{
    name:'Gempa|Earthquake',color:'#ac4935',source:bmkg,
    prompt:'Guncangan sudah berhenti. Puing di barat dan timur. Cari lapangan terbuka.|Shaking has stopped. Avoid debris to the west and east. Find an open field.',
    note:'Saat berguncang, lindungi kepala dan leher. Setelah reda, jauhi bangunan rusak.|During shaking protect your head and neck. Afterwards avoid damaged buildings.',
    affected:(x,y,t)=>Math.min(distance(x,y,4,3),distance(x,y,16,2))<1.5+Math.floor(t/3)
  },{
    name:'Tsunami|Tsunami',color:'#14649d',source:bmkg,
    prompt:'Gempa kuat di pantai sudah reda. Segera menuju bukit di barat, menjauh dari laut.|Strong coastal shaking has stopped. Head uphill west immediately, away from the sea.',
    note:'Tetap di tempat tinggi sampai ada pemberitahuan aman dari pihak berwenang.|Stay on high ground until authorities give the all-clear.',
    affected:(x,y,t)=>x>=19-t*.95||y>=9&&x>=16-t*.9
  },{
    name:'Erupsi|Eruption',color:'#a14327',source:sleman,
    prompt:'Petugas memerintahkan evakuasi. Hindari lereng utara dan alur sungai di barat.|Evacuation ordered. Avoid the northern slope and western river channel.',
    note:'Ikuti petugas menuju pos yang ditentukan. Jauhi lembah dan sungai dari gunung.|Follow officials to designated shelters. Avoid valleys and rivers draining the volcano.',
    affected:(x,y,t)=>distance(x,y,6,0)<=2+t*.7||Math.abs(x-3-y*.3)<1.5&&y<=3+t
  },{
    name:'Kebakaran gedung|Building fire',color:'#c64719',
    source:'https://rsudkoja.jakarta.go.id/ppid-koja/include/doc/79-CODE-RED.pdf',
    prompt:'Lantai dasar. Hindari api dan asap di timur dan selatan. Pilih pintu keluar.|Ground floor. Avoid fire and smoke to the east and south. Choose an exit.',
    note:'Ikuti jalur evakuasi yang aman dan petugas. Jangan gunakan lift.|Follow safe evacuation signs and staff instructions. Do not use lifts.',
    affected:(x,y,t)=>Math.min(distance(x,y,18,4),distance(x,y,14,10))<=1+t*.46
  }
];

const routes=[
  [[10,6],[9,6],[8,6],[7,6],[7,5],[7,4],[7,3],[6,3],[5,3],[4,3],[3,3],[2,3]],
  [[10,6],[11,6],[12,6],[13,6],[13,5],[13,4],[13,3],[14,3],[15,3],[16,3],[17,3],[18,3]],
  [[10,6],[10,7],[10,8],[11,8],[12,8],[13,8],[14,8],[14,9]]
];
export function journey(scenario,index){
  const path=routes[index];
  const hit=path.findIndex(([x,y],step)=>scenario.affected(x,y,step));
  return {path,last:hit<0?path.length-1:hit,blocked:hit>=0};
}

function draw(canvas,scenario,trip,step){
  const ctx=canvas.getContext('2d');
  ctx.setTransform(2,0,0,2,0,0);
  function rect(x,y,w,h,color){
    ctx.fillStyle=color;ctx.fillRect(x,y,w,h);
  }
  rect(0,0,420,220,'#bcd6be');
  for(let y=0;y<11;y++)for(let x=0;x<21;x++){
    const a=x*20,b=y*20;
    if((x+y*3)%5<3){
      rect(a+3,b+5,15,14,'#809d93');
      rect(a+2,b+2,15,14,'#eaf0db');
      rect(a+4,b+4,11,4,'#cddcc6');
    }
  }
  function line(path,width,color){
    ctx.beginPath();
    for(const [x,y] of path)ctx.lineTo(10+x*20,10+y*20);
    ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();
  }
  for(const path of routes)line(path,17,'#fff9e9');
  for(let y=0;y<11;y++)for(let x=0;x<21;x++)if(scenario.affected(x,y,step)){
    rect(x*20,y*20,20,20,scenario.color);
    line([[x-.24,y+.24],[x+.24,y-.24]],2,'#ffffff77');
  }
  ctx.setLineDash([4,6]);
  for(const path of routes)line(path,3,'#203648');
  ctx.setLineDash([]);
  if(trip)line(trip.path.slice(0,step+1),6,'#112e40');
  function marker([x,y],label,color,r){
    ctx.beginPath();ctx.arc(x*20+10,y*20+10,r,0,Math.PI*2);
    ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke();
    ctx.font='bold 16px system-ui';ctx.textAlign='center';ctx.fillStyle='white';
    ctx.fillText(label,x*20+10,y*20+15);
  }
  routes.forEach((path,i)=>marker(path.at(-1),'ABC'[i],'#183445',14));
  const stopped=trip?.blocked&&step===trip.last;
  marker(trip?.path[step]??routes[0][0],stopped?'×':'●',stopped?'#a42112':'#006145',11);
}

export function openDisaster({show,action,back,t}){
  const title=t('Simulasi bencana|Disaster simulation');
  function menu(){
    show(title,t('Denah fiktif untuk latihan. Saat darurat, ikuti arahan petugas setempat. Jalur ini tidak berlaku di dunia nyata.|Fictional drill map. In an emergency follow local authorities. These routes are not for real use.'),
      [back()],scenarios.map(s=>action(s.name,()=>play(s),'','spark')));
  }
  function play(s){
    const canvas=document.createElement('canvas');
    canvas.width=840;canvas.height=440;canvas.className='wide drillMap';
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',t('Denah fiktif. A di barat, B di timur, C di selatan.|Fictional plan. A west, B east, C south.'));
    const status=document.createElement('div');
    status.className='wide';status.setAttribute('role','status');
    const link=document.createElement('a');
    link.className='wide';link.href=s.source;link.target='_blank';link.rel='noopener noreferrer';
    link.textContent=t('Panduan resmi ↗|Official guide ↗');
    const list=()=>action('Skenario|Scenarios',menu,'','book');
    const heading=t('Latihan fiktif|Fictional drill')+' · '+t(s.name);
    const legend=t('● Posisi awal · Arsiran menunjukkan bahaya. Pilih jalur ke pos.|● Start · Hatching marks danger. Choose a route to a post.');
    function choose(i){
      const trip=journey(s,i);
      let step=0,timer,automatic=!matchMedia('(prefers-reduced-motion: reduce)').matches;
      const control=action('Langkah berikut|Next step',advance,'main');
      function advance(){
        if(step>=trip.last||!canvas.isConnected||canvas.closest('[hidden]'))return;
        draw(canvas,s,trip,++step);
        const done=step===trip.last;
        status.textContent='ABC'[i]+' · '+t('Langkah |Step ')+step;
        if(done){
          clearTimeout(timer);
          const result=trip.blocked?'Jalur terputus. Coba jalur lain.|Route blocked. Try another route.':'Tiba di titik kumpul.|Assembly point reached.';
          status.textContent+=' · '+t(result);
          show(heading,t(s.note),[list(),action('Ulangi|Retry',()=>play(s),'main')],[canvas,status,link]);
        }else if(automatic)timer=setTimeout(advance,350);
      }
      function resume(){
        automatic=true;
        const pause=action('Jeda|Pause',()=>{
          clearTimeout(timer);automatic=false;
          manual();
        },'main');
        show(heading,t(s.prompt),[list(),pause],[canvas,status]);
        timer=setTimeout(advance,350);
      }
      function manual(){
        show(heading,t(s.prompt),[list(),action('Putar|Play',resume),control],[canvas,status]);
      }
      if(automatic)resume();else manual();
      status.textContent=t('Jalur |Route ')+'ABC'[i];
    }
    status.textContent=legend;
    show(heading,t(s.prompt),[list()],[canvas,status,...['A · Barat|A · West','B · Timur|B · East','C · Selatan|C · South'].map((label,i)=>action(label,()=>choose(i),i===2?'wide':''))]);
    draw(canvas,s,null,0);
  }
  menu();
}
