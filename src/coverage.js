import history from './osm-history.json' with {type:'json'};

export function openCoverage(go){
  const dialog=document.getElementById('coverageDialog'),en=document.documentElement.lang==='en';
  const t=(id,eng)=>en?eng:id;
  const rows=__COVERAGE__.slice().sort((a,b)=>a[0].localeCompare(b[0])||a[1].localeCompare(b[1]));
  const max=Math.max(...rows.map(r=>r[2]));
  const updated=new Map();
  for(const item of history)for(const city of item.cities??[]){
    if(!item.rollback&&(!updated.has(city)||updated.get(city)<item.time))updated.set(city,item.time);
  }
  dialog.replaceChildren();
  function add(parent,tag,text){
    const el=document.createElement(tag);
    if(text!=null)el.textContent=text;
    parent.append(el);
    return el;
  }
  const head=add(dialog,'div');
  head.style.cssText='display:flex;justify-content:space-between;align-items:center';
  add(head,'h2',t('Cakupan peta','Map coverage')).id='coverageHeading';
  add(head,'button',t('Tutup','Close')).onclick=()=>dialog.close();
  add(dialog,'p',t('Batang menunjukkan jumlah petak. Tanggal menunjukkan sinkronisasi OSM terakhir yang tercatat.','Bars compare tile counts. Dates show the last recorded OSM sync.'));
  const scenes=__COMPARISON__;
  if(scenes.length){
    const panel=add(dialog,'details');
    panel.id='mapCompare';
    const sync=history[0];
    add(panel,'summary',t('Bandingkan peta','Compare maps')+' \u00b7 OSM #'+sync.sequence+' \u00b7 '+sync.time.slice(0,10)+(sync.rollback?t(' (dibatalkan)',' (rollback)'):''));
    const select=add(panel,'select');
    select.setAttribute('aria-label',t('Petak yang berubah','Changed tile'));
    for(const [city,id] of scenes)add(select,'option',city+' \u00b7 '+id);
    const pair=add(panel,'div');
    const canvases=[t('Sebelum','Before'),t('Sesudah','After')].map(label=>{
      const box=add(pair,'div'),canvas=add(box,'canvas');
      canvas.width=canvas.height=400;
      canvas.setAttribute('aria-label',label);
      add(box,'strong',label);
      return canvas;
    });
    const caption=add(panel,'small');
    function compare(){
      const [, ,context,removed,added]=scenes[select.selectedIndex];
      for(const [i,canvas] of canvases.entries()){
        const ctx=canvas.getContext('2d');
        ctx.fillStyle='#f1f5ed';ctx.fillRect(0,0,400,400);
        function trace(rows,color){
          ctx.fillStyle=ctx.strokeStyle=color;
          for(const [kind,points] of rows){
            ctx.beginPath();
            if(kind==='places')ctx.arc(points[0],points[1],7,0,Math.PI*2);
            else for(let j=0;j<points.length;j+=2)ctx.lineTo(points[j],points[j+1]);
            ctx.lineWidth=kind==='roads'?5:2;
            if(kind!=='roads'){ctx.globalAlpha=.55;ctx.fill();ctx.globalAlpha=1;}
            ctx.stroke();
          }
        }
        trace(context,'#a8b6b2');
        trace(i?added:removed,i?'#00765f':'#b43c1c');
      }
      caption.textContent=t('Objek berubah \u00b7 sebelumnya ','Changed features \u00b7 before ')+removed.length+t(', sesudahnya ',', after ')+added.length+' \u00b7 \u00a9 OpenStreetMap contributors';
    }
    select.onchange=compare;
    panel.ontoggle=()=>{if(panel.open)compare();};
  }
  const search=add(dialog,'input');
  search.type='search';
  search.placeholder=t('Cari provinsi atau kabupaten/kota','Find province or district');
  search.setAttribute('aria-label',search.placeholder);
  const summary=add(dialog,'p');
  summary.setAttribute('role','status');
  const list=add(dialog,'div');
  list.id='coverageRows';
  function show(){
    const query=search.value.trim().toLowerCase();
    const filtered=rows.filter(([province,city])=>(province+' '+city).toLowerCase().includes(query));
    const total=i=>filtered.reduce((n,r)=>n+r[i],0).toLocaleString(en?'en':'id');
    summary.textContent=filtered.length+t(' daerah · ',' districts · ')+total(2)+t(' petak · ',' tiles · ')+total(3)+t(' bangunan bertag',' tagged buildings');
    list.replaceChildren();
    const ceiling=filtered.length===rows.length?max:Math.max(1,...filtered.map(r=>r[2]));
    for(const [province,city,tiles,tags,houses,lon,lat] of filtered){
      const item=add(list,'button');
      add(item,'strong',city+' · '+province);
      const bar=add(item,'meter');
      bar.max=ceiling;bar.value=tiles;bar.setAttribute('aria-label',t('Petak','Tiles'));
      add(item,'small',tiles+t(' petak · ',' tiles · ')+tags+t(' bertag · ',' tagged · ')+houses+t(' rumah adat',' traditional houses'));
      add(item,'small','OSM · '+(updated.get(city)?.slice(0,10)??t('Riwayat belum tersedia','History unavailable')));
      item.disabled=!Number.isFinite(lon)||!Number.isFinite(lat);
      item.onclick=()=>{dialog.close();go(lon,lat);};
    }
    list.scrollTop=0;
  }
  search.oninput=show;
  show();
  dialog.showModal();
  search.focus();
}
