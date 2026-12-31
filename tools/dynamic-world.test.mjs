import test from 'node:test';
import assert from 'node:assert/strict';
import {ll} from '../src/jakpus.js';
import {cameraZone,shiftMinutes,zoneName} from '../src/dynamic-world.js';
import {sunTimes,midnightOf} from '../src/sky.js';
import {worldActivity,scheduled} from '../src/city-life.js';
import {updateDay} from '../src/hud.js';

test('camera follows provincial time zones across straits and inland borders',()=>{
  const zone=cameraZone();
  for(const [lon,lat,name] of [
    [106.8,-6.2,'WIB'],[114.37,-8.2,'WIB'],[114.45,-8.15,'WITA'],[115.21,-8.65,'WITA'],
    [113.91,-2.21,'WIB'],[114.59,-3.32,'WITA'],[117,-.5,'WITA'],[119.41,-5.14,'WITA'],
    [123.6,-10.16,'WITA'],[128.18,-3.69,'WIT'],[127.38,.79,'WIT'],[140.7,-2.5,'WIT']
  ]){
    const [x,n]=ll(lon,lat);
    assert.equal(zoneName(zone(x,-n)),name,String(lon));
  }
});

test('local midnight and the slider preserve the same instant across three zones',()=>{
  const now=Date.parse('2026-12-31T16:00:00Z');
  for(const offset of [0,60,120]){
    const local=shiftMinutes(1380,offset);
    assert.equal(shiftMinutes(local,-offset),1380);
    assert.equal(midnightOf(now,offset)+local*60000,now);
  }
  const [rise,set]=sunTimes(now,-2.5,140.7,120);
  assert.ok(rise>300&&rise<360&&set>1050&&set<1140);
});

test('today follows local holiday rollover without a device time zone dependency',()=>{
  const nodes={todayDate:{},todayMode:{}};
  globalThis.document={documentElement:{lang:'id'},getElementById:id=>nodes[id]};
  try{
    const now=Date.parse('2026-12-31T16:00:00Z');
    assert.equal(updateDay('today',1380,['20270101'],now,0),'work');
    assert.equal(updateDay('today',0,['20270101'],now,60),'weekend');
    assert.match(nodes.todayDate.textContent,/2027 WITA$/);
    assert.equal(updateDay('work',60,['20270101'],now,120),'work');
    assert.match(nodes.todayDate.textContent,/2027 WIT$/);
  }finally{delete globalThis.document;}
});

test('market visits respect opening hours and seasonal scenes take priority',()=>{
  for(const [h,id] of [[4.99,undefined],[5,'morningMarket'],[10,undefined],[18,'nightMarket'],[23,undefined]]){
    assert.equal(worldActivity(h,[]),id);
    if(id)assert.ok(scheduled(id,h,'work',{}));
  }
  assert.equal(worldActivity(20,[{started:true,id:'newyear',view:[]}]),'event-newyear');
});
