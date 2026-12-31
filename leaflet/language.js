// Match the diorama's language preference, including private browsing fallback.
const key='indomap.language';
export function preferredLanguage(saved,browser){
  return ['id','en'].includes(saved)?saved:/^en(?:-|$)/i.test(browser)?'en':'id';
}

export function setupLanguage(onChange){
  const picker=document.querySelector('#language');
  const preview=document.querySelector('#demo iframe');
  const translations=[];
  for(const [data,attr] of [['en',null],['en-label','aria-label'],['en-title','title'],['en-content','content']]){
    for(const el of document.querySelectorAll('[data-'+data+']')){
      const id=attr?el.getAttribute(attr):el.textContent;
      const en=el.getAttribute('data-'+data);
      translations.push(lang=>{
        const text=lang==='en'?en:id;
        if(attr)el.setAttribute(attr,text);
        else el.textContent=text;
      });
    }
  }
  // Keep the preview in sync even if localStorage is blocked.
  function sync(){
    preview?.contentWindow?.postMessage({leafletLanguage:picker.value},location.origin);
  }
  function apply(lang){
    document.documentElement.lang=picker.value=lang;
    for(const translate of translations)translate(lang);
    for(const span of document.querySelectorAll('span[lang]'))span.hidden=span.lang!==lang;
    picker.dispatchEvent(new Event('sync'));
    onChange(lang);
    sync();
  }
  picker.onchange=()=>{
    try{localStorage.setItem(key,picker.value);}catch{}
    apply(picker.value);
  };
  window.addEventListener('storage',e=>{
    if(e.key===key||e.key===null)apply(preferredLanguage(e.newValue,navigator.language));
  });
  if(preview)preview.addEventListener('load',sync);
  else if(window!==parent){
    window.addEventListener('message',e=>{
      if(e.origin!==location.origin||e.source!==parent)return;
      const lang=e.data?.leafletLanguage;
      if(lang==='en'||lang==='id'){
        picker.hidden=true;
        apply(lang);
      }
    });
  }
  let saved;
  try{saved=localStorage.getItem(key);}catch{}
  apply(preferredLanguage(saved,navigator.language));
}
