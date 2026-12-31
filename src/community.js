import {KX,KY,LAT0,LON0} from './jakpus.js';

const tracker='https://github.com/indomap/indomap.github.io/issues';
const types=['Bangunan|Building','Jalan atau sungai|Road or river','Label|Label','Landmark|Landmark','Cerita|Story','Pembaruan OSM|OSM update'];

export function changesets(value){
  const ids=new Set();
  for(const item of value.trim().split(/[\s,]+/).filter(Boolean)){
    const match=item.match(/^(?:https:\/\/(?:www\.)?openstreetmap\.org\/changeset\/)?([1-9]\d{0,11})\/?(?:#map=[\d./-]+)?$/);
    if(!match)return null;
    ids.add(match[1]);
  }
  return ids.size<=5?[...ids]:null;
}

export function draft({x,z,view,name,type,description,source,credit,ids}){
  const lat=(LAT0-z/KY).toFixed(6),lon=(LON0+x/KX).toFixed(6);
  // Only the camera hash belongs in a public issue, never the host's URL parameters.
  const hash=new URL(view).hash;
  const title='['+type+'] '+(name.trim()||lat+', '+lon);
  const body=[
    '### '+type, '📍 '+lat+', '+lon,
    '[INDOMAP](https://indomap.github.io/'+hash+') · [OpenStreetMap](https://www.openstreetmap.org/?mlat='+lat+'&mlon='+lon+'#map=18/'+lat+'/'+lon+')',
    'OSM changesets: '+(ids.join(', ')||'-'),
    ...ids.map(id=>'https://www.openstreetmap.org/changeset/'+id),
    '',description.trim(),'',
    source&&'Referensi / Reference: '+source,
    credit&&'Kredit / Credit: '+credit.trim()
  ].filter(line=>line!==false&&line!=null).join('\n').trim();
  const url=new URL(tracker+'/new');
  url.searchParams.set('title',title);
  url.searchParams.set('body',body);
  return {url:url.href,title,body};
}

export function openContribution(point){
  const en=document.documentElement.lang==='en',t=s=>s.split('|')[+en]??s;
  const dialog=document.getElementById('community');
  const node=(tag,text,attrs={})=>Object.assign(document.createElement(tag),{textContent:text},attrs);
  const link=(text,href)=>node('a',text,{href,target:'_blank',rel:'noopener noreferrer'});
  const heading=node('h2',t('Kontribusi peta|Map contributions'),{id:'communityTitle'});
  const form=node('form','');
  const coordinates=(LAT0-point.z/KY).toFixed(6)+', '+(LON0+point.x/KX).toFixed(6);
  form.append(node('small',coordinates+' · '+t(point.name?'Lokasi terpilih|Selected location':'Tengah peta|Map centre')));
  function field(text,tag,attrs){
    const label=node('label',t(text)),input=node(tag,'',attrs);
    label.append(input);form.append(label);
    return input;
  }
  const type=field('Jenis kontribusi|Category','select');
  for(const name of types)type.add(new Option(t(name)));
  const name=field('Nama tempat|Place name','input',{maxLength:100,value:point.name.slice(0,100)});
  const description=field('Apa yang perlu ditambah atau diperbaiki?|What should we add or correct?','textarea',{rows:3,maxLength:1200,required:true});
  const source=field('Tautan sumber atau foto (opsional)|Source or photo URL (optional)','input',{type:'url',placeholder:'https://…',pattern:'https://.+',maxLength:350});
  const osm=field('Changeset OSM (opsional)|OSM changesets (optional)','input',{placeholder:'194008743, 194014169',maxLength:500});
  form.append(node('small',t('Maksimal 5 nomor atau tautan changeset, pisahkan dengan koma.|Up to 5 changeset IDs or links, separated by commas.')));
  const credit=field('Nama untuk kredit publik (opsional)|Public credit name (optional)','input',{maxLength:70});
  const note=node('small',t('Draf menyertakan koordinat dan kamera. Setelah ditinjau, kirim sendiri di GitHub. Gunakan sumber yang boleh dibagikan. Hindari data pribadi.|The draft includes coordinates and camera. Review it and submit on GitHub. Only share permitted sources. Omit personal data.'));
  const footer=node('footer','');
  const action=(text,fn)=>node('button',t(text),{type:'button',onclick:fn});
  footer.append(action('Tutup|Close',()=>dialog.close()),node('button',t('Tinjau draf|Review draft'),{type:'submit',className:'main'}));
  const history=node('details','');
  history.append(node('summary',t('Kredit kontributor daerah|Regional contributors')));
  for(const [region,author,issue] of [['Kepulauan Tanimbar','looperid',134]]){
    history.append(link(region+' · '+author+' ↗',tracker+'/'+issue));
  }
  form.append(note,footer,history);
  const edit=()=>{dialog.replaceChildren(heading,form);dialog.scrollTop=0;};
  description.oninput=()=>description.setCustomValidity('');
  osm.oninput=()=>osm.setCustomValidity('');
  type.onchange=()=>{
    osm.setCustomValidity('');
    osm.required=type.selectedIndex===types.length-1;
    osm.parentElement.firstChild.textContent=t(osm.required?'Changeset OSM|OSM changesets':'Changeset OSM (opsional)|OSM changesets (optional)');
  };
  form.onsubmit=e=>{
    e.preventDefault();
    const ids=changesets(osm.value);
    if(!ids||(!ids.length&&type.selectedIndex===types.length-1)){
      osm.setCustomValidity(t('Masukkan 1–5 nomor atau tautan changeset OSM.|Enter 1–5 OSM changeset IDs or links.'));
      return osm.reportValidity();
    }
    if(!description.value.trim()){
      description.setCustomValidity(t('Isi rincian kontribusi.|Add contribution details.'));
      return description.reportValidity();
    }
    const result=draft({...point,name:name.value,type:type.value,description:description.value,source:source.value,credit:credit.value,ids});
    const preview=node('textarea','',{readOnly:true,rows:11,value:result.body});
    const label=node('label',result.title);label.append(preview);
    const buttons=node('footer',''),long=result.url.length>7500;
    const copy=action('Salin|Copy',async()=>{
      try{await navigator.clipboard.writeText(result.body);copy.textContent=t('Tersalin|Copied');}
      catch{preview.focus();preview.select();}
    });
    const open=link(t('Buka GitHub ↗|Open GitHub ↗'),long?tracker+'/new?title='+encodeURIComponent(result.title):result.url);
    open.className='main';
    buttons.append(action('Tutup|Close',()=>dialog.close()),action('Edit|Edit',()=>{edit();description.focus();}),copy,open);
    dialog.replaceChildren(heading,label,node('small',t(long?'Salin isi draf dan tempel di GitHub.|Copy the draft and paste it on GitHub.':'Periksa draf publik ini. Foto juga bisa dilampirkan di GitHub.|Review this public draft. You can attach photos on GitHub.')),buttons);
    dialog.scrollTop=0;buttons.children[1].focus();
  };
  dialog.onkeydown=e=>e.stopPropagation();
  edit();dialog.showModal();
  type.focus({preventScroll:true});
}
