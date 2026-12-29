// Available provinces open an existing mapped destination; the rest are non-interactive.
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
  ...['Aceh','Sumatera Utara','Sumatera Barat','Riau','Kepulauan Riau','Jambi',
    'Sumatera Selatan','Bengkulu','Lampung','Kepulauan Bangka Belitung',
    'Kalimantan Barat','Kalimantan Tengah','Kalimantan Selatan','Kalimantan Timur','Kalimantan Utara',
    'Sulawesi Utara','Gorontalo','Sulawesi Tengah','Sulawesi Barat','Sulawesi Selatan','Sulawesi Tenggara',
    'Maluku','Maluku Utara','Papua','Papua Barat','Papua Barat Daya','Papua Tengah','Papua Pegunungan','Papua Selatan'].map(name=>[name]),
];

export function createAbout({onOpen,go,guide}){
  const box=document.getElementById('about');
  const open=()=>{onOpen();box.showModal();box.scrollTop=0;};
  for(const id of ['aboutOpen','aboutLink'])document.getElementById(id).onclick=open;
  document.getElementById('aboutClose').onclick=()=>box.close();
  document.getElementById('guideOpen').onclick=()=>{box.close();guide();};
  const numbers=()=>{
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
