import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('small seconds follow simulation time, pause and minute rollover',()=>{
  const source=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
  const code=source.slice(source.indexOf('  const m = Math.floor(minutes);'),source.indexOf('\n}',source.indexOf('function displayClock(')));
  const nodes=Object.fromEntries(['clockMinute','clockSeconds','time'].map(id=>[id,{}]));
  const context={minutes:0,displayedMinute:-1,displayedSecond:-1,$:id=>nodes[id]};
  for(const [minutes,clock,seconds] of [[748,'12:28','00'],[748.5,'12:28','30'],[748.5,'12:28','30'],[748+59/60,'12:28','59'],[749,'12:29','00'],[0,'00:00','00']]){
    context.minutes=minutes;
    runInNewContext('{'+code+'}',context);
    assert.equal(nodes.clockMinute.textContent,clock);
    assert.equal(nodes.clockSeconds.textContent,seconds);
    assert.equal(nodes.time.value,Math.floor(minutes));
  }
  const html=readFileSync(new URL('../src/index.html',import.meta.url),'utf8');
  assert.match(html,/<small id="clockSeconds">00<\/small>/);
  assert.match(html,/#clockSeconds\{font-size:\.55em/);
});
