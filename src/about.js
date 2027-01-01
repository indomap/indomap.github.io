import historyRows from './osm-history.json' with {type:'json'};

export function showUpdates(box,rows,en){
  const content=box.querySelector('div');
  box.querySelector('summary').textContent=en?'Map updates':'Pembaruan peta';
  content.replaceChildren();
  const append=(parent,tag,text)=>{
    const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
  };
  if(!rows.length)append(content,'p',en?'No daily updates published yet.':'Belum ada pembaruan harian yang diterbitkan.');
  for(const row of rows.slice(0,14)){
    const card=append(content,'article','');
    const stamp=new Date(row.time).toLocaleDateString(en?'en-GB':'id-ID',{timeZone:'Asia/Jakarta',day:'numeric',month:'short',year:'numeric'});
    append(card,'strong',stamp+' · '+(row.rollback?(en?'Rollback':'Pemulihan'):'OSM')+' #'+row.sequence);
    const counts=en?['Buildings','Roads','Water','Places','Edited','Removed','Tiles']:['Bangunan','Jalan','Perairan','Tempat','Diubah','Dihapus','Petak'];
    const stats=['buildings','roads','water','places','modified','deleted','tiles'].flatMap((key,i)=>row[key]?[counts[i]+' '+row[key]]:[]);
    append(card,'div',stats.join(' · ')||(en?'No map changes':'Tanpa perubahan peta'));
    if(row.cities.length)append(card,'small',row.cities.slice(0,6).join(', ')+(row.cities.length>6?' +'+(row.cities.length-6):''));
    if(row.run)append(card,'a',en?'View report':'Lihat laporan').href='https://github.com/indomap/indomap.github.io/actions/runs/'+row.run;
  }
  append(content,'a','© OpenStreetMap contributors · Geofabrik').href='https://download.geofabrik.de/asia/indonesia.html';
}

// Each card opens a mapped destination.
export const provinces=[
  ['DKI Jakarta',[-884,-640,340,48,25,62]],
  ['Banten',[-22332,-1605,128,190,30,7.9]],
  ['Jawa Barat',[86727,79741,150,200,30,14]],
  ['Jawa Tengah',[396955,89470,3600,25,45,0]],
  ['DI Yogyakarta',[390747,178126,3600,25,45,0]],
  ['Jawa Timur',[653263,119606,3600,25,45,0]],
  ['Bali',[911600,251400,100000,0,78,0]],
  ['Nusa Tenggara Barat',[1189000,265000,432000,0,80,0]],
  ['Nusa Tenggara Timur',[1685000,371000,770000,0,80,0]],
  ['Aceh',[-1274746,-1297097,4200,25,48,0]],
  ['Sumatera Utara',[-902774,-1079665,4200,25,48,0]],
  ['Sumatera Barat',[-717176,-578255,4200,25,48,0]],
  ['Riau',[-596321,-742296,4200,25,48,0]],
  ['Kepulauan Riau',[-264414,-786291,4200,25,48,0]],
  ['Jambi',[-356936,-507067,4200,25,48,0]],
  ['Sumatera Selatan',[-230105,-352753,4200,25,48,0]],
  ['Bengkulu',[-506344,-264321,4200,25,48,0]],
  ['Lampung',[-173551,-83368,4200,25,48,0]],
  ['Kepulauan Bangka Belitung',[-80586,-447818,4200,25,48,0]],
  ['Kalimantan Barat',[277496,-680659,4200,25,48,0]],
  ['Kalimantan Tengah',[784245,-439505,4200,25,48,0]],
  ['Kalimantan Selatan',[885134,-302789,4200,25,48,0]],
  ['Kalimantan Timur',[1141353,-627777,4200,25,48,0]],
  ['Kalimantan Utara',[1165369,-996870,4200,25,48,0]],
  ['Sulawesi Utara',[1992869,-847752,4200,25,48,0]],
  ['Gorontalo',[1795540,-743070,4200,25,48,0]],
  ['Sulawesi Tengah',[1442604,-583782,4200,25,48,0]],
  ['Sulawesi Barat',[1334145,-387131,4200,25,48,0]],
  ['Sulawesi Selatan',[1392027,-115203,4200,25,48,0]],
  ['Sulawesi Tenggara',[1735555,-242213,4200,25,48,0]],
  ['Maluku',[2362406,-274712,4200,25,48,0]],
  ['Maluku Utara',[2293457,-764736,4200,25,48,0]],
  ['Papua',[3749911,-403270,4200,25,48,0]],
  ['Papua Barat',[3013605,-588093,4200,25,48,0]],
  ['Papua Barat Daya',[2704274,-586103,4200,25,48,0]],
  ['Papua Tengah',[3172088,-311301,4200,25,48,0]],
  ['Papua Pegunungan',[3553799,-230496,4200,25,48,0]],
  ['Papua Selatan',[3714496,255548,4200,25,48,0]],
];

export function createAbout({onOpen,go,guide}){
  const box=document.getElementById('about');
  const open=()=>{onOpen();box.showModal();box.scrollTop=0;};
  for(const id of ['aboutOpen','aboutLink'])document.getElementById(id).onclick=open;
  document.getElementById('aboutClose').onclick=()=>box.close();
  document.getElementById('guideOpen').onclick=()=>{box.close();guide();};
  const numbers=()=>{
    showUpdates(box.querySelector('#mapUpdates'),historyRows,document.documentElement.lang==='en');
    for(const node of box.querySelectorAll('[data-count]'))node.textContent=Number(node.dataset.count).toLocaleString(document.documentElement.lang);
  };
  numbers();
  document.addEventListener('languagechange',numbers);
  // Shortcuts must not reach the map behind it.
  box.addEventListener('keydown',e=>e.stopPropagation());
  box.addEventListener('click',e=>{
    const province=e.target.closest('[data-province]');
    const view=province&&provinces[province.dataset.province]?.[1];
    if(view){go(view);box.close();}
    else if(e.target===box)box.close();
  });
}
