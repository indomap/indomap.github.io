import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

function rows(name){
  const [header,...lines]=readFileSync('docs/quality-'+name+'.csv','utf8').trim().split(/\r?\n/);
  const keys=header.split(',');
  return lines.map(line=>{
    const values=line.split(',');
    assert.equal(values.length,keys.length);
    return Object.fromEntries(keys.map((key,i)=>[key,/^\d+$/.test(values[i])?Number(values[i]):values[i]]));
  });
}
const city=r=>r.province+'/'+r.slug;
const sum=(rows,key)=>rows.reduce((n,r)=>n+r[key],0);
const geometry=rows('geometry');

test('National geometry and examples cover the same findings',()=>{
  const examples=rows('samples');
  const sampleKeys=new Set(examples.map(r=>city(r)+'/'+r.type));
  assert.equal(sampleKeys.size,examples.length);
  assert.equal(new Set(geometry.map(city)).size,514);
  assert.equal(sum(geometry,'tiles'),228504);
  for(const r of geometry){
    assert.ok(r.duplicate<=r.overlap && r.runwayRemaining<=r.runway && r.landmarkRemaining<=r.landmark);
    for(const key of Object.keys(r).slice(5)){
      assert.ok(Number.isInteger(r[key])&&r[key]>=0);
      if(r[key])assert.ok(sampleKeys.delete(city(r)+'/'+key));
    }
  }
  assert.equal(sampleKeys.size,0);
  for(const r of examples){
    assert.ok(+r.lat>=-12 && +r.lat<=7 && +r.lon>=94 && +r.lon<=142);
    assert.ok(['main','small'].includes(r.layer)&&Number.isInteger(r.index));
  }
});

test('Each unmatched reference has one reason and smaller thresholds are cumulative',()=>{
  const gaps=rows('gaps');
  assert.deepEqual(gaps.map(city).sort(),geometry.map(city).sort());
  assert.equal(sum(gaps,'mapped'),sum(geometry,'main')+sum(geometry,'small')+68268-97518);
  assert.equal(sum(gaps,'reference'),104665231);
  for(const r of gaps){
    const reasons=['lt16','m16_25','m25_36','gt2500','other','source','score','invalid','shape'];
    assert.equal(reasons.reduce((n,key)=>n+r[key],0),r.outside20);
    assert.ok(r.outside50<=r.outside20 && r.outside20<=r.reference);
    assert.ok(r.gap25<=r.m25_36 && r.gap16<=r.m25_36+r.m16_25);
    for(const prefix of ['eligible','gap','far'])assert.ok(r[prefix+25]<=r[prefix+16]);
    for(const t of [25,16]){
      assert.ok(r['far'+t]<=r.outside50 && r['far'+t]<=r['gap'+t] && r['gap'+t]<=r['eligible'+t]);
    }
  }
});

test('Imagery URLs use the selected z18 tile in row/column order',()=>{
  const imagery=rows('imagery');
  assert.equal(new Set(imagery.map(r=>r.slug)).size,6);
  for(const r of imagery){
    assert.ok(r.imagery.endsWith('/18/'+r.y+'/'+r.x));
    assert.ok(r.below36<=r.outside50 && r.outside50<=r.reference);
  }
});
