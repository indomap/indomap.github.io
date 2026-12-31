const text=(id,en)=>document.documentElement.lang==='en'?en:id;
const $=s=>document.querySelector(s);

// One popup outside the scrolling panel. The select remains the source of
// values, translated option labels, disabled state and change events.
export function mapControls(map){
  const popup=document.createElement('div');
  popup.className='mapChoices';
  popup.hidden=true;
  popup.innerHTML='<input type="search" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="mapOptions"><div id="mapOptions" role="listbox"></div>';
  document.body.append(popup);
  const input=popup.firstElementChild,list=popup.lastElementChild;
  let current,anchor,active,rows;
  function close(restore=false){
    if(!anchor)return;
    popup.hidden=true;
    anchor.setAttribute('aria-expanded','false');
    if(restore)anchor.focus({preventScroll:true});
    current=anchor=null;
  }
  function highlight(i){
    input.removeAttribute('aria-activedescendant');
    if(!rows.length)return;
    active=(i+rows.length)%rows.length;
    for(const el of list.children)el.setAttribute('aria-selected',el===list.children[active]);
    input.setAttribute('aria-activedescendant',list.children[active].id);
    list.children[active].scrollIntoView({block:'nearest'});
  }
  function choose(i){
    if(!rows[i])return;
    const select=current;
    select.value=rows[i].value;
    close(true);
    select.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function filter(){
    const q=input.value.trim().toLowerCase();
    rows=Array.from(current.options).filter(o=>!o.disabled&&o.text.toLowerCase().includes(q));
    list.replaceChildren();
    rows.forEach((o,i)=>{
      const option=document.createElement('div');
      option.id='mapOption-'+i;
      option.setAttribute('role','option');
      option.textContent=o.text;
      option.onclick=()=>choose(i);
      list.append(option);
    });
    if(!rows.length)list.textContent=text('Tidak ada pilihan','No matches');
    highlight(Math.max(0,rows.findIndex(o=>o.selected)));
  }
  function position(){
    if(!anchor)return;
    const r=anchor.getBoundingClientRect(),v=window.visualViewport;
    const top=v?.offsetTop??0,bottom=top+(v?.height??innerHeight);
    const width=Math.min(innerWidth-16,Math.max(212,r.width));
    const above=r.top-top>bottom-r.bottom;
    const space=Math.max(130,above?r.top-top-14:bottom-r.bottom-14);
    const height=Math.min(space,290,bottom-top-16);
    Object.assign(popup.style,{width:width+'px',maxHeight:height+'px',
      left:Math.max(8,Math.min(r.left,innerWidth-width-8))+'px',
      top:Math.max(top+8,Math.min(bottom-height-8,above?r.top-height-5:r.bottom+5))+'px'});
  }
  input.oninput=filter;
  input.onkeydown=e=>{
    if(e.isComposing)return;
    if(e.key==='Tab'){close(true);return;}
    if(!['ArrowDown','ArrowUp','Escape','Enter'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Escape')close(true);
    else if(e.key==='Enter')choose(active);
    else highlight(active+(e.key==='ArrowDown'?1:-1));
  };
  document.addEventListener('pointerdown',e=>{if(!popup.contains(e.target)&&!anchor?.contains(e.target))close();});
  document.addEventListener('scroll',e=>{if(!popup.contains(e.target))position();},true);
  window.addEventListener('resize',position);
  window.visualViewport?.addEventListener('resize',position);
  for(const select of document.querySelectorAll('select')){
    const button=document.createElement('button');
    button.type='button';button.className='mapChoice';button.id=select.id+'Choice';
    button.setAttribute('aria-haspopup','listbox');
    button.setAttribute('aria-controls','mapOptions');
    button.setAttribute('aria-expanded','false');
    select.classList.add('mapSource');
    select.after(button);
    const sync=()=>{
      button.textContent=select.selectedOptions[0]?.text??'';
      button.disabled=select.disabled;button.hidden=select.hidden;
      const title=select.getAttribute('aria-label')||select.closest('label')?.querySelector('span')?.textContent;
      button.setAttribute('aria-label',[title,button.textContent].filter(Boolean).join(', '));
      if(anchor===button&&(button.disabled||button.hidden))close();
    };
    new MutationObserver(sync).observe(select,{childList:true,subtree:true,attributes:true});
    select.addEventListener('change',sync);
    select.addEventListener('sync',sync);
    sync();
    function open(){
      if(anchor===button)return close(true);
      close();anchor=button;current=select;
      input.value='';input.placeholder=text('Cari pilihan','Search options');
      input.setAttribute('aria-label',input.placeholder);
      button.setAttribute('aria-expanded','true');
      popup.hidden=false;position();filter();input.focus({preventScroll:true});
    }
    button.onclick=open;
    button.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open();}};
  }
  const area=$('.preview')||document.body,full=document.createElement('button');
  full.className='mapFull';full.type='button';
  area.append(full);
  function refresh(){
    const on=document.fullscreenElement===area||area.classList.contains('mapMax');
    full.textContent=on?'↙':'⛶';
    full.title=on?text('Keluar layar penuh','Exit fullscreen'):text('Layar penuh','Fullscreen');
    full.setAttribute('aria-label',full.title);
    full.setAttribute('aria-pressed',String(on));
  }
  function resize(){
    refresh();requestAnimationFrame(()=>map.invalidateSize({pan:true,animate:false}));
  }
  full.onclick=async()=>{
    if(document.fullscreenElement===area)return document.exitFullscreen();
    if(!area.classList.contains('mapMax')&&document.fullscreenEnabled){
      try{await area.requestFullscreen();return;}catch{}
    }
    area.classList.toggle('mapMax');resize();
  };
  document.addEventListener('fullscreenchange',resize);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&area.classList.contains('mapMax')){area.classList.remove('mapMax');resize();}});
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  refresh();
}
