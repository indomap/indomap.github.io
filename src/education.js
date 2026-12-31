import {openDisaster} from './disaster.js';
import {capitals,capitalCard,topics} from './lessons.js';

export function openEducation({drill,places,paint,button,visit,store,shuffle,sound}){
  const en=document.documentElement.lang==='en';
  const t=s=>s.split('|')[+en]??s;
  const saved=store('indomap.education.v1',{});
  const best=saved.value&&typeof saved.value==='object'&&!Array.isArray(saved.value)?saved.value:{};
  const byId=new Map(places.map(p=>[p.id,p]));
  const names={capitals:'Ibu kota provinsi|Provincial capitals',...Object.fromEntries(Object.entries(topics).map(([key,[title]])=>[key,title]))};
  const pictures={capitals:'pin',geography:'map',nature:'layers',history:'book',culture:'star',safety:'spark'};
  let classroom=false;
  const action=(name,fn,style,picture='next')=>button(t(name),fn,style,picture);
  const back=()=>action('Topik|Topics',menu,'','book');
  function show(title,body,actions,items=[]){
    paint(title,body,actions,items);
    document.querySelector('#gameExtra button:not(:disabled),#gameButtons .main,#gameButtons button')?.focus({preventScroll:true});
  }
  function menu(){
    const choices=Object.keys(names).map(key=>{
      const count=key==='capitals'?(classroom?38:8):topics[key][1].length;
      const record=!classroom&&Number.isInteger(best[key])?' · '+t('Rekor|Best')+' '+best[key]+'/'+count:'';
      const b=action(names[key],()=>start(key),'lesson',pictures[key]);
      const small=document.createElement('small');
      small.textContent=count+t(classroom?' lokasi| stops':' soal| questions')+record;
      b.append(small);
      return b;
    });
    show(t('Ruang Belajar|Learning room'),t(classroom?'Tur kelas · Diskusikan pertanyaan, lalu buka pembahasannya bersama.|Class tour · Discuss each question, then reveal the explanation together.':'Kuis · Pilih topik dan amati peta. Soal ibu kota diacak dari 38 provinsi.|Quiz · Choose a topic and explore the map. Capitals are drawn from 38 provinces.'),
      [action(classroom?'Beralih ke kuis|Switch to quiz':'Tur kelas tanpa skor|Class tour without scores',()=>{classroom=!classroom;menu();},'main'),
       action('Simulasi bencana|Disaster simulation',()=>openDisaster({show,action,back,t}),'','spark')],choices);
  }
  function start(key){
    const cards=key==='capitals'?(classroom?capitals:shuffle(capitals).slice(0,8)).map(row=>capitalCard(row,shuffle)):
      topics[key][1].map(([id,prompt,answers,note])=>({...byId.get(id),prompt,answers,note}));
    run(key,classroom?cards:shuffle(cards),false);
  }
  function run(key,cards,review){
    let index=0;
    const missed=[];
    const heading=()=>t(names[key])+' · '+(index+1)+' / '+cards.length;
    const next=()=>++index===cards.length?finish():ask();
    const forward=()=>action(index+1<cards.length?'Berikutnya|Next':classroom?'Selesai|Finish':'Hasil|Results',next,'main');
    function ask(){
      const card=cards[index];
      visit(card.view);
      let answered=false;
      function explain(choice){
        if(answered)return;
        answered=true;
        const right=choice===card.answers[0];
        if(!classroom){
          if(!right)missed.push(card);
          sound(right?'win':'lose');
        }
        const result=classroom?card.name:right?t('Benar!|Correct!'):t('Belum tepat|Not quite');
        const details=[];
        if(key==='safety'){
          const link=document.createElement('a');
          link.className='wide';
          link.href='https://content.bmkg.go.id/wp-content/uploads/Petunjuk-keselamatan-gembabumi-tsunami_171024.pdf';
          link.target='_blank';link.rel='noopener noreferrer';
          link.textContent=t('Panduan gempa dan tsunami BMKG ↗|BMKG earthquake and tsunami guide ↗');
          details.push(link);
        }
        show(heading()+' · '+result,t(card.answers[0])+' — '+t(card.note),[back(),forward()],details);
      }
      const actions=[back()];
      if(classroom){
        if(index)actions.push(action('Sebelumnya|Previous',()=>{index--;ask();},'','prev'));
        actions.push(action('Bahas|Discuss',()=>explain(null),'main'));
      }
      show(heading(),t(card.prompt),actions,classroom?[]:shuffle(card.answers).map(a=>action(a,()=>explain(a),'wide','quiz')));
    }
    function finish(){
      const score=cards.length-missed.length;
      if(!review&&!classroom){
        best[key]=Math.max(Number.isInteger(best[key])?best[key]:0,score);
        saved.set(best);
      }
      const actions=[back()];
      if(missed.length)actions.push(action('Ulangi yang keliru|Retry mistakes',()=>run(key,missed,true),'main'));
      else actions.push(action('Mulai lagi|Restart',()=>start(key),'main'));
      show(t(names[key]),classroom?t('Tur selesai. Bandingkan dua lokasi yang kalian kunjungi.|Tour complete. Compare two places you visited.'):
        t(review?'Latihan ulang|Review':'Hasil kuis|Quiz result')+' · '+score+' / '+cards.length,actions);
    }
    ask();
  }
  if(drill)openDisaster({show,action,back,t});else menu();
}
