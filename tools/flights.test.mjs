import { readFileSync } from 'node:fs';
import regional from '../src/models/transport/regional.json' with { type: 'json' };
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { fields, flights, flightPose, flightBoard, links, mountFlights } from '../src/models/transport/flights.js';
import { shell } from '../src/models/transport/airport.js';
import { ll } from '../src/jakpus.js';
import routes from '../src/models/transport/domestic.json' with { type: 'json' };
import { domesticFields } from '../src/models/transport/domestic.js';

test('national flights follow the referenced fixes in order in both directions',()=>{
  const codes=new Set(domesticFields.map(f=>f.iata));
  for(const code of ['BTJ','KNO','BPN','DPS','LOP','KOE','UPG','MDC','AMQ','TTE','SOQ','DJJ'])
    assert.ok(codes.has(code),code);
  for(const {from,to,plan,points} of routes){
    assert.ok(Number.isInteger(plan)&&plan>0);
    for(const reverse of [false,true]){
      const trip=flights().find(r=>r.plan===plan&&r.from.iata===(reverse?to:from));
      assert.equal(trip.to.iata,reverse?from:to);
      const path=trip.track.line.p;
      let cursor=0,matched=0;
      for(const [id,lon,lat] of reverse?[...points].reverse():points){
        const [x,n]=ll(lon,lat);
        if([trip.from,trip.to].some(a=>Math.hypot(a.x-x,a.z+n)<=30000))continue;
        // The curved turn cuts inside the published fix.
        while(cursor<path.length&&Math.hypot(path[cursor][0]-x,path[cursor][1]+n)>13000)cursor++;
        assert.ok(cursor<path.length,trip.number+' '+id);
        matched++;
      }
      assert.ok(matched>0,from+to);
    }
  }
});

test('both directions of the Saumlaki–Ambon service use the existing SXK airfield',()=>{
  const sxk=domesticFields.find(f=>f.iata==='SXK');
  assert.equal(sxk.id,'WPAS');
  const trips=flights();
  assert.ok(trips.some(f=>f.from===sxk&&f.to.iata==='AMQ'));
  assert.ok(trips.some(f=>f.to===sxk&&f.from.iata==='AMQ'));
});

test('national ground paths join the modelled runway and park at the same stand',()=>{
  for(const field of domesticFields)for(const stand of field.stands){
    assert.deepEqual(stand.in.slice(-2),stand.push.slice(0,2));
    assert.deepEqual(stand.push.slice(-2),stand.out.slice(0,2));
    for(const [x,z] of [stand.in.slice(0,2),stand.out.slice(-2)]){
      const u=x-field.x,v=z-field.z;
      assert.ok(Math.abs(u*Math.sin(field.angle)+v*Math.cos(field.angle))<.01,field.iata);
      assert.ok(Math.hypot(u,v)<=field.length/2+.01,field.iata);
    }
    const row=flights().find(r=>r.from===field&&r.origin.stand===stand);
    if(row)assert.ok(row.track.a.leaving.every(l=>l.time>=0),field.iata);
  }
});

test('Jakarta to Jayapura keeps one aircraft visible across the archipelago',()=>{
  const row=flights().find(r=>r.from.iata==='CGK'&&r.to.iata==='DJJ');
  const world=new THREE.Group(),markers=[];
  const update=mountFlights({add:()=>{}},world,markers,()=>{});
  let label;
  for(let i=0;i<=100;i++){
    const t=row.leave+(row.park-row.leave)*i/100;
    markers.length=0;
    update(t,flightPose(row,t));
    const current=markers.find(m=>m.id===row.key);
    assert.ok(current);
    label??=current;
    assert.equal(current,label);
  }
  update(0,{x:0,z:0});
  assert.equal(world.children.length,0);
});

test('both airport boards share a unique daily flight and matching gate times',()=>{
  const rows=flights();
  assert.equal(new Set(rows.map(r=>r.key)).size,rows.length);
  for(const [a,b] of links)for(const [x,y] of [[a,b],[b,a]]){
    const trips=rows.filter(r=>r.from.iata===x&&r.to.iata===y);
    assert.ok(trips.length>=3,x+y);
    if(x==='HLP'&&y==='BDO')assert.ok(trips.length>=12&&trips.every(r=>r.type==='AT72'));
  }
  for(const a of fields){
    const board=flightBoard(a);
    const used=[];
    for(const {row,arrival,time} of board){
      assert.equal(time,arrival?Math.round(row.park):row.leave);
      assert.equal(arrival?row.to:row.from,a);
      assert.ok(row.leave<row.climbAt&&row.climbAt<row.finalAt&&row.finalAt<row.land&&row.land<row.park&&row.end<1440);
      const at=arrival?row.land:row.leave+row.track.a.leaving.at(-1).t/60;
      assert.ok(used.every(t=>Math.abs(t-at)>=2));
      used.push(at);
    }
  }
});

test('continuous gate-to-gate poses at both runway joins and throughout cruise',()=>{
  for(const row of flights()){
    const at=t=>flightPose(row,t,()=>100);
    assert.equal(at(row.leave-.01),null);
    assert.equal(at(row.leave).phase,'Pushback');
    assert.equal(at(row.land-.1).phase,'Pendekatan');
    assert.equal(at(row.park+.1).phase,'Parkir');
    assert.equal(at(row.end+.01),null);
    for(const t of [row.climbAt,row.finalAt]){
      const p=at(t-1e-6),q=at(t+1e-6);
      assert.ok(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)<.1,row.key);
      assert.ok(Math.abs(p.speed-q.speed)<.1);
    }
    for(let t=row.leave;t<row.end;t+=.5){
      const p=at(t);
      assert.ok(Number.isFinite(p.x+p.z+p.y+p.pitch+p.yaw+p.speed)&&p.y>=0,row.key);
    }
    assert.equal(at((row.climbAt+row.finalAt)/2).phase,'Jelajah');
  }
});

test('ATR propellers rotate separately and a moving flight retains its label outside both airport tiles',()=>{
  const group=shell('AT72','XX'),before=group.children[0].instanceMatrix.array.slice();
  group.userData.spin(.34);
  assert.notDeepEqual(group.children[0].instanceMatrix.array,before);
  const world=new THREE.Group(),markers=[],view={add:()=>{}};
  const update=mountFlights(view,world,markers,()=>{});
  const row=flights().find(r=>r.from.iata==='HLP'&&r.to.iata==='BDO');
  let label;
  for(const t of [row.leave,(row.climbAt+row.finalAt)/2,row.park+1]){
    markers.length=0;
    update(t,flightPose(row,t));
    const current=markers.find(r=>r.id===row.key);
    assert.ok(current);
    label??=current;
    assert.equal(current,label);
  }
  update(0,{x:0,z:0});
  assert.equal(world.children.length,0);
});

test('extra runway and apron footprints clear generated obstacles only on the pavement',async()=>{
  const {fitSites}=await import('../src/models/sites.js');
  const {airfields}=await import('../src/models/java-airfields.js');
  for(const a of airfields){
    const {x,z,angle,gate,apron}=a;
    const tile={x,y:-z,bounds:[x-1500,-z-1500,x+1500,-z+1500],blocks:new Int16Array([0,0,20,20,0,60,2800,2800,20,20,0,60])};
    const cleared=fitSites(tile,[],()=>false);
    assert.equal(tile.blocks.length,6);
    assert.ok(cleared(x+gate*Math.cos(angle)+apron*Math.sin(angle),z-gate*Math.sin(angle)+apron*Math.cos(angle)));
    assert.ok(!cleared(x+1400,z-1400));
  }
});

test('cruise uses feet above sea level, route direction and aircraft limits',()=>{
  const limits={STOL:20000,A320:39100,B737:41000,AT72:25000};
  const seen=new Set();
  for(const row of flights()){
    const t=row.climbAt+(row.track.stages[1].t+row.track.stages[1].time/2)/60;
    const p=flightPose(row,t,()=>800),q=flightPose(row,t,()=>0);
    assert.equal(p.phase,'Jelajah');
    assert.equal(p.altitudeFt,q.altitudeFt);
    assert.ok(Math.abs(q.y-p.y-800)<1e-6);
    assert.ok(p.altitudeFt<=limits[row.type]);
    const key=row.from.iata+row.to.iata+row.type;
    const ft={CGKSUBA320:35000,SUBCGKA320:34000,HLPBDOAT72:11000,BDOHLPAT72:10000}[key];
    if(ft){seen.add(key);assert.equal(p.altitudeFt,ft);}
  }
  assert.equal(seen.size,4);
});

test('every airport on the menu has reciprocal flights matching the coverage report',()=>{
  const airports=new Map(fields.map(f=>[f.iata,f]));
  assert.equal(airports.size,fields.length);
  assert.equal(new Set(fields.map(f=>f.id)).size,fields.length);
  const pairs=new Set(links.map(([a,b])=>[a,b].sort().join('/')));
  assert.equal(pairs.size,links.length);
  for(const [a,b,source] of regional){
    assert.notEqual(a,b);
    assert.ok(Number.isInteger(source)&&source>0||source===a||source===b);
    assert.ok(flights().some(r=>r.from.iata===a&&r.to.iata===b&&r.source===source&&!r.plan));
  }
  const csv=readFileSync(new URL('../docs/cakupan-penerbangan.csv',import.meta.url),'utf8');
  for(const line of csv.trim().split(/\r?\n/).slice(1)){
    const [id,iata,,,destinations]=line.split(','),code=iata||id;
    if(!destinations){assert.ok(!airports.has(code),code);continue;}
    const field=airports.get(code);
    assert.ok(field,code);
    const rows=flightBoard(field);
    for(const arrival of [false,true]){
      const actual=rows.filter(b=>b.arrival===arrival).map(b=>arrival?b.row.from.iata:b.row.to.iata);
      assert.equal([...new Set(actual)].sort().join(' '),destinations,code);
    }
    airports.delete(code);
  }
  assert.equal(airports.size,0);
});

test('short strips use a smaller aircraft and lift off before the runway ends',()=>{
  for(const row of flights()){
    const {from,to,track:{a}}=row;
    if(Math.min(from.length,to.length)<1150)assert.equal(row.type,'STOL',row.number);
    const [x,z]=a.depart.at(a.line+a.takeoff);
    assert.ok(Math.hypot(from.x-x,from.z-z)<from.length/2,from.iata);
    assert.ok(a.leaving.every(l=>l.time>=0)&&row.track.b.landing.every(l=>l.time>=0));
  }
  const row=flights().find(r=>r.from.length<300);
  const mountain=()=>4000;
  for(const t of [row.climbAt,row.finalAt]){
    const p=flightPose(row,t,mountain);
    assert.ok(p.y>=180);
  }
});

test('published regional corridors keep their fixes and differ from endpoint-only services',()=>{
  for(const [a,b,lon,lat] of [
    ['CGK','TRK',113.14167,-3.96667],['BPN','TRK',117.16548,.41378],
    ['LNU','TRK',117.37323,2.83747],['DJJ','MKQ',140.26667,-6.11167],
    ['DJJ','OKL',140.56063,-3.41495],['DJJ','WAJK',140.59197,-3.91754],
    ['RTO','CBN',107.8753,-6.2151]
  ]){
    const [x,n]=ll(lon,lat);
    for(const [from,to] of [[a,b],[b,a]]){
      const row=flights().find(r=>r.from.iata===from&&r.to.iata===to);
      assert.equal(row.estimated,false);
      assert.ok(row.track.line.p.some(([u,v])=>Math.hypot(u-x,v+n)<13000),from+to);
    }
  }
  assert.equal(flights().find(r=>r.from.iata==='AAP'&&r.to.iata==='BEJ').estimated,true);
});
