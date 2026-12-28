// What <dijawa-map> of embed.js asks for in the address, see README.md. Anyone can
// edit an address, so unknown values are ignored.
const PARTS=['panel','map','labels','tools'],skies=['sun','cloud','rain','storm','smog'];

export function decodeOptions(hash){
  const query=new URLSearchParams(hash.replace(/^#/,'')),options={};
  const time=/^([01]\d|2[0-3])([0-5]\d)$/.exec(query.get('jam')??'');
  if(time)options.minutes=time[1]*60+ +time[2];
  if(skies.includes(query.get('cuaca')))options.weather=query.get('cuaca');
  if(['id','en'].includes(query.get('bahasa')))options.language=query.get('bahasa');
  const ui=query.get('ui');
  if(ui==='all'||ui==='none')options.hide=ui==='all'?[]:[...PARTS];
  else if(ui&&ui.split('.').every(part=>PARTS.includes(part)))options.hide=PARTS.filter(part=>!ui.split('.').includes(part));
  // An update holds all values, but only these are new.
  const changed=query.get('ubah')?.split('.');
  if(changed)options.changed=changed;
  return options;
}

// Only what is new. Without `ubah`, as in a shared link, that is everything.
export function news(hash){
  const {changed,...options}=decodeOptions(hash);
  if(!changed)return {...options,view:true};
  for(const [name,key] of [['minutes','jam'],['weather','cuaca'],['language','bahasa'],['hide','ui']])
    if(!changed.includes(key))delete options[name];
  return {...options,view:changed.includes('lihat')};
}

// A reload writes a new view in the address. These parts have to survive it.
export function kept(hash){
  const query=new URLSearchParams(hash.replace(/^#/,''));
  return ['ui','bahasa'].filter(key=>query.has(key)).map(key=>'&'+key+'='+encodeURIComponent(query.get(key))).join('');
}
