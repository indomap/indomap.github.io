import test from 'node:test';
import assert from 'node:assert/strict';
import {capitals,capitalCard,topics} from '../src/lessons.js';
import {openEducation} from '../src/education.js';
import {ordered,peaks,registered,resolveLandmarks} from '../src/landmark-list.js';
import {siteCatalog} from '../src/models/sites.js';
import {icons} from '../src/models/regional-icons.js';
import {venueViews} from '../src/models/venues.js';

const places=[...ordered(resolveLandmarks(registered(),siteCatalog({stops:{},routes:[]}),icons,venueViews)),...peaks];
test('each province has one capital and each learning stop has a camera',()=>{
  assert.equal(capitals.length,38);
  for(const index of [0,1])assert.equal(new Set(capitals.map(c=>c[index])).size,38);
  for(const row of capitals){
    const card=capitalCard(row,a=>a);
    assert.equal(card.answers[0],row[1]);
    assert.equal(new Set(card.answers).size,3);
    assert.ok(card.view.every(Number.isFinite));
  }
  for(const [,cards] of Object.values(topics))for(const [id,prompt,answers,note] of cards){
    assert.ok(places.find(p=>p.id===id)?.view.slice(0,6).every(Number.isFinite),id);
    assert.equal(new Set(answers).size,3);
    for(const text of [prompt,note])assert.equal(text.split('|').length,2);
  }
});

function panel(t,lang){
  const before=globalThis.document;
  t.after(()=>{globalThis.document=before;});
  globalThis.document={documentElement:{lang},createElement:()=>({}),querySelector:()=>null};
  const ui={visits:[],saved:{}};
  openEducation({places,paint(title,body,actions,items){Object.assign(ui,{title,body,actions,items});},
    button:(label,click)=>({label,click,append(){}}),visit:view=>ui.visits.push(view),
    store:()=>({value:{},set:v=>{ui.saved={...v};}}),shuffle:a=>a,sound(){}});
  return ui;
}

test('quiz scores the first attempt only and reviews only missed stops',t=>{
  const ui=panel(t,'id');
  ui.items[1].click();
  for(let i=0;i<4;i++){
    const answer=ui.items[i===0?1:0];
    answer.click();answer.click();
    assert.match(ui.title,i===0?/Belum tepat/:/Benar!/);
    ui.actions.at(-1).click();
  }
  assert.deepEqual(ui.saved,{geography:3});
  ui.actions.at(-1).click();
  assert.match(ui.title,/1 \/ 1/);
  ui.items[0].click();ui.actions.at(-1).click();
  assert.deepEqual(ui.saved,{geography:3});
});
test('classroom reveals answers on demand and never changes scores',t=>{
  const ui=panel(t,'en');
  ui.actions[0].click();
  ui.items[0].click();
  for(const [,name] of capitals){
    assert.match(ui.body,/What is the capital/);
    ui.actions.at(-1).click();
    assert.ok(ui.body.includes(name));
    ui.actions.at(-1).click();
  }
  assert.equal(ui.visits.length,38);
  assert.deepEqual(ui.saved,{});
});
test('every drill gives feedback and a BMKG reference',t=>{
  const ui=panel(t,'en');
  ui.items.at(-1).click();
  for(let i=0;i<4;i++){
    ui.items[0].click();
    assert.equal(new URL(ui.items[0].href).hostname,'content.bmkg.go.id');
    ui.actions.at(-1).click();
  }
});
