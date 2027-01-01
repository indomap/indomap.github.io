import test from 'node:test';
import assert from 'node:assert/strict';
import {detailLayer,localRecords,waterHighlights} from '../src/local-details.js';
import {mappedHouses} from '../src/houses.js';
import {houseLayer,houseRows} from '../src/models/houses.js';
import {pickedBuilding,buildingInfo,infoLines} from '../src/building-info.js';
import records from '../src/local-details.json' with {type:'json'};
import houses from '../src/mapped-houses.json' with {type:'json'};
import audit from '../src/house-audit.json' with {type:'json'};

const widths=[22,20,16,12,9,6,4.5],tile={x:0,y:0,blocks:[],roads:[],water:[]};
const ring=[-32,-32,32,-32,32,32,-32,32];
const plot=kind=>[kind,1,0,0,30,ring];
const count=group=>group.children.reduce((sum,m)=>sum+m.count,0);

test('every mapped sample belongs to one half-open cell and has a source id',()=>{
  for(const [kind,list] of Object.entries(records)){
    const ids=new Set();
    for(const [id,x,n,r,end] of list){
      assert.ok(Number.isSafeInteger(id)&&id>0&&!ids.has(id));
      ids.add(id);
      const has=bounds=>localRecords(bounds).some(([k,i])=>k===kind&&id===i);
      assert.ok(has([x,n,x+1,n+1]));
      assert.ok(!has([x-1,n-1,x,n]));
      if(Array.isArray(end)){
        assert.ok(r>=10&&end.length>=6&&end.length%2===0);
        assert.ok(end.every(v=>Number.isFinite(v)&&Math.abs(v)<=82));
      }
    }
  }
});

test('local batches respect the road, tree and furniture switches and occupied lots',()=>{
  const street={...tile,roads:[[4,[-42,0,42,0]]]};
  const rows=[['zebra',1,0,0],['stop',2,8,7]];
  const render=options=>count(detailLayer(street,rows,widths,options));
  assert.ok(render({})>render({stops:false}));
  assert.equal(render({roads:false}),0);
  assert.equal(render({blocked:()=>true}),0);
  assert.equal(count(detailLayer(tile,rows,widths)),0);
  for(const k of ['palm','coconut','mangrove']){
    assert.equal(count(detailLayer(tile,[plot(k)],widths,{trees:false})),0);
    assert.ok(count(detailLayer(tile,[plot(k)],widths))>0);
  }
  for(const k of ['tea','rice','pond']){
    const layer=detailLayer(street,[plot(k)],widths,{height:(x,z)=>x*.05+z*.03});
    const mesh=layer.children[0];
    assert.ok(mesh.count>0&&mesh.count<=520);
    for(let i=0;i<mesh.count;i++){
      const m=mesh.instanceMatrix.array.subarray(i*16,i*16+16);
      assert.ok(m.every(Number.isFinite)&&Math.abs(m[14])>widths[4]/2);
    }
    assert.equal(count(detailLayer(tile,[plot(k)],widths,{blocked:()=>true})),0);
  }
});

test('moored boats and glints stay on mapped water and share bounded batches',()=>{
  const boat=['mooring',3,0,0];
  assert.equal(count(detailLayer(tile,[boat],widths)),0);
  assert.ok(count(detailLayer(tile,[boat],widths,{sea:x=>x>1}))>0);
  assert.equal(count(detailLayer(tile,[boat],widths,{sea:x=>x>12})),0);
  assert.equal(waterHighlights([[0,0,3,0,3,2,0,2]]).length,0);
  const water=[ring],highlights=waterHighlights(water);
  assert.equal(highlights.length,1);
  const layer=detailLayer({...tile,water},[boat,...highlights,['pier',8,1,2,20,14]],widths);
  assert.equal(layer.children.length,2);
  assert.ok(layer.children.every(m=>m.userData.sharedDetail&&m.instanceMatrix.array.every(Number.isFinite)));
});

test('house audit follows visible instances, including the roof after culling',()=>{
  const id='westsumatra12791-8259',blocks=houses[id].flatMap(r=>r.slice(2));
  const rows=houseRows({...tile,blocks},mappedHouses(id,blocks),null);
  const group=houseLayer(0,0,rows);
  group.userData.update({height:110,visible:(x,h,z)=>x===rows[1][1]&&z===-rows[1][2]});
  for(const mesh of group.children){
    assert.equal(mesh.count,1);
    const found=pickedBuilding(mesh,0),info=buildingInfo(found);
    assert.equal(found.way,houses[id][1][0]);
    assert.equal(info.name,audit[found.way][0]);
    assert.equal(info.url,'https://www.openstreetmap.org/way/'+found.way);
    assert.ok(info.area>0&&info.height>0);
  }
  for(const row of Object.values(houses).flat()){
    const [name,offset,overlap]=audit[row[0]];
    assert.ok(name&&offset>=0&&offset<=2&&overlap>=75&&overlap<=100);
  }
  const generic=buildingInfo({ring,h:10});
  assert.equal(generic.area,4096);
  assert.equal(generic.url,undefined);
  assert.match(infoLines(generic).at(-1),/Perkiraan/);
});
