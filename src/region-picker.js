import { searchPlaces } from './place-search.js';
import { hudView, view } from './view-size.js';
const normalize = text => text.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();

// Keep hours and minutes together so "07:30" cannot match "07:00 → 08:30".
export function panelSearchKey(text){
  return normalize(text.replace(/\b(\d{1,2})[:.](\d{2})\b/g,(_,hour,minute)=>hour.padStart(2,'0')+minute));
}

function regionQuery(query){
  return normalize(query).replace(/\bpik([12])\b/g,'pik $1').replace(/\bscentia\b/g,'scientia')
      .replace(/\bbeeze\b/g,'breeze').replace(/\bbossgil\b/g,'bosgil')
      .replace(/\bbandar (?:jskarta|jakarta)\b/g,'bandar djakarta');
}

function searchKey(option,group) {
  return normalize([option.text,group,option.value,option.dataset?.alias].join(' '));
}

export function setupPanelPickers(){
  for(const select of document.querySelectorAll('.sheet select')){
    const id=select.id || select.closest('details').id;
    const trigger=document.createElement('button');
    trigger.type='button';
    trigger.id=id+'Picker';
    trigger.className='pickerButton';
    trigger.append(document.createElement('span'));
    trigger.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-haspopup','listbox');
    select.hidden=true;
    select.after(trigger);
    const label=select.closest('label');
    if(label)label.htmlFor=trigger.id;
    const menu=document.getElementById('panelPicker').content.firstElementChild.cloneNode(true);
    const input=menu.querySelector('input'),list=menu.querySelector('[role=listbox]');
    input.placeholder=id==='route'?'Cari rute…':id==='labelCategory'?'Cari kategori…':'Cari jam atau tujuan…';
    input.setAttribute('aria-label',input.placeholder);
    list.id=id+'Options';
    input.setAttribute('aria-controls',list.id);
    trigger.setAttribute('aria-controls',list.id);
    document.body.append(menu);
    setupPicker(select,trigger,menu);
  }
}

export function setupRegionPicker(places) {
  setupPicker(document.getElementById('region'),document.getElementById('jump'),document.getElementById('regionMenu'),places);
}

function setupPicker(select,trigger,menu,places){
  const input=menu.querySelector('input');
  const list=menu.querySelector('[role=listbox]');
  const empty=menu.querySelector('[role=status]');
  const online=menu.querySelector('#regionOnline');
  const credit=menu.querySelector('#regionCredit');
  const results = document.createElement('div');
  let request;
  const groups = new Map(), items = [];
  let matches = [], active = -1;

  function populate(){
    highlight(-1);
    list.replaceChildren();
    groups.clear();
    items.length=0;
    for (const option of select.options) {
      if (places ? !option.value : option.disabled || option.hidden) continue;
      const group = option.closest('optgroup')?.label;
      if (group && !groups.has(group)) {
        const section = document.createElement('div');
        section.setAttribute('role','group');
        section.setAttribute('aria-label',group);
        const title = document.createElement('span');
        title.textContent = group;
        section.append(title);
        groups.set(group,section);
        list.append(section);
      }
      const row = document.createElement('div');
      row.id = places ? 'region-' + option.value : list.id+'-'+option.index;
      row.setAttribute('role','option');
      row.textContent = option.label;
      const item = {row,option,key:places ? searchKey(option,group) : panelSearchKey(option.label)};
      row.onclick = () => choose(option);
      row.onpointermove = e => {
        if (e.pointerType==='mouse' && (e.movementX || e.movementY)) highlight(matches.indexOf(item));
      };
      items.push(item);
      (groups.get(group) || list).append(row);
    }

    if(places)list.append(results);
  }
  if(places)populate();
  else {
    // Routes can be rebuilt when a mode changes or more flights arrive.
    const sync=()=>{
      const name=select.getAttribute('aria-label');
      const value=select.selectedOptions[0]?.label || name;
      trigger.disabled=select.disabled || !select.options.length;
      trigger.firstChild.textContent=value;
      trigger.setAttribute('aria-label',name+', '+value);
      list.setAttribute('aria-label',name);
      menu.setAttribute('aria-label',name);
      if(!menu.hidden){
        if(trigger.disabled)toggle(false,false);
        else {populate();filter();}
      }
    };
    new MutationObserver(sync).observe(select,{childList:true,subtree:true,characterData:true,
      attributes:true,attributeFilter:['disabled','selected','label','aria-label']});
    select.addEventListener('change',sync);
    sync();
  }
  function cancel(){
    request?.abort();
    request=null;
  }
  async function search(){
    if(request||!online||online.hidden)return;
    const controller=request=new AbortController();
    const timer=setTimeout(()=>controller.abort(),10000);
    input.focus({preventScroll:true});
    online.hidden=true;
    empty.textContent='Mencari lokasi…';
    try{
      const found=await searchPlaces(input.value,controller.signal);
      const rows=await places.covered(found);
      if(request!==controller)return;
      if(controller.signal.aborted)throw Error('Timeout');
      if(!rows.length){
        empty.textContent='Tidak ada hasil di wilayah peta. Coba tambahkan nama kota.';
        return;
      }
      empty.hidden=true;
      credit.hidden=false;
      matches=rows.slice(0,8).map((place,index)=>{
        const row=document.createElement('div');
        row.id='online-'+index;
        row.setAttribute('role','option');
        row.textContent=place.name;
        if(place.address){
          const address=document.createElement('small');
          address.textContent=place.address;
          row.append(address);
        }
        row.onclick=()=>{toggle(false);places.go(place);};
        row.onpointermove=e=>{if(e.pointerType==='mouse')highlight(index);};
        results.append(row);
        return {row};
      });
      highlight(0);
    }catch{
      if(request===controller)empty.textContent='Pencarian online gagal. Periksa koneksi dan coba lagi.';
    }finally{
      clearTimeout(timer);
      if(request===controller){
        request=null;
        online.hidden=matches.length>0;
      }
    }
  }
  if(online)online.onclick=search;
  if(places)document.addEventListener('languagechange',()=>{
    for(const item of items){
      const group=item.option.closest('optgroup')?.label;
      item.key=searchKey(item.option,group);
    }
    if(!menu.hidden)filter();
  });
  function highlight(index) {
    if (active===index) return;
    matches[active]?.row.setAttribute('aria-selected','false');
    active = index;
    const row = matches[index]?.row;
    if (!row) return input.removeAttribute('aria-activedescendant');
    row.setAttribute('aria-selected','true');
    input.setAttribute('aria-activedescendant',row.id);
  }
  function filter() {
    cancel();
    highlight(-1);
    results.replaceChildren();
    if(credit)credit.hidden=true;
    const words=(places ? regionQuery(input.value) : panelSearchKey(input.value)).split(' ');
    matches = items.filter(({key,row}) => {
      row.hidden = !words.every(word => key.includes(word));
      return !row.hidden;
    });
    for (const section of groups.values()) section.hidden = !section.querySelector('[role=option]:not([hidden])');
    empty.hidden = matches.length>0;
    if(online)online.hidden = empty.hidden;
    if(places&&!empty.hidden)empty.textContent='Lokasi tidak ditemukan.';
    list.scrollTop = 0;
    if (words[0] && matches.length) highlight(0);
  }
  function position() {
    if (menu.hidden) return;
    const rect=trigger.getBoundingClientRect();
    const left=rect.left*hudView.zoom;
    if(!places){
      if(!rect.width)return toggle(false,false);
      const viewport=window.visualViewport;
      const y=(viewport?.offsetTop || 0)*hudView.zoom+12;
      const bottom=y+(viewport?.height*hudView.zoom || hudView.h)-24;
      const above=rect.top*hudView.zoom-8-y,below=bottom-rect.bottom*hudView.zoom-8;
      const height=Math.min(420,Math.max(above,below,220),bottom-y);
      menu.style.maxHeight=height+'px';
      menu.style.left=Math.max(12,Math.min(left,hudView.w-menu.offsetWidth-12))+'px';
      const start=below>=above?rect.bottom*hudView.zoom+8:rect.top*hudView.zoom-8-height;
      menu.style.top=Math.max(y,Math.min(start,bottom-height))+'px';
      return;
    }
    const top = Math.ceil(trigger.parentElement.getBoundingClientRect().bottom*hudView.zoom)+8;
    menu.style.left = (view.w<=560 ? 12 : Math.min(left,hudView.w-menu.offsetWidth-12))+'px';
    menu.style.top = top+'px';
    menu.style.maxHeight = Math.min(470,(window.visualViewport?.height*hudView.zoom || hudView.h)-top-12)+'px';
  }
  function toggle(open,restoreFocus=true) {
    if(!open)cancel();
    menu.hidden = !open;
    trigger.setAttribute('aria-expanded',open);
    input.setAttribute('aria-expanded',open);
    if (open) {
      if(!places)populate();
      input.value = '';
      filter();
      position();
      input.focus({preventScroll:true});
      if(!places){
        highlight(matches.findIndex(item=>item.option.selected));
        matches[active]?.row.scrollIntoView({block:'nearest'});
      }
    } else if (restoreFocus) trigger.focus({preventScroll:true});
  }
  function choose(option) {
    toggle(false);
    select.selectedIndex = option.index;
    if(!places)select.dispatchEvent(new Event('input',{bubbles:true}));
    select.dispatchEvent(new Event('change',{bubbles:true}));
  }
  trigger.onclick = () => toggle(menu.hidden);
  input.oninput = filter;
  input.onkeydown = e => {
    if (e.isComposing) return;
    if (e.key==='Escape') {
      e.preventDefault();
      e.stopPropagation();
      toggle(false);
    } else if (e.key==='Enter' && (matches[active]||(online&&!online.hidden))) {
      e.preventDefault();
      if(matches[active])matches[active].row.click();
      else search();
    } else if (matches.length && (e.key==='ArrowDown' || e.key==='ArrowUp')) {
      e.preventDefault();
      const next = e.key==='ArrowDown' ? active+1 : active<=0 ? matches.length-1 : active-1;
      highlight(next % matches.length);
      matches[active].row.scrollIntoView({block:'nearest'});
    }
  };
  const dismiss = e => {
    if (!menu.hidden && !menu.contains(e.target) && !trigger.contains(e.target)) toggle(false,false);
  };
  document.addEventListener('pointerdown',dismiss);
  document.addEventListener('focusin',dismiss);
  trigger.closest('.sheet')?.addEventListener('scroll',position);
  window.visualViewport?.addEventListener('scroll',position);
  window.addEventListener('resize',position);
  window.visualViewport?.addEventListener('resize',position);
}
