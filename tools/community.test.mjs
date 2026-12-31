import test from 'node:test';
import assert from 'node:assert/strict';
import {changesets,draft} from '../src/community.js';

test('OSM submissions accept up to five unique changeset IDs or OpenStreetMap links',()=>{
  assert.deepEqual(changesets('194008743, https://www.openstreetmap.org/changeset/194014169#map=18/-7.8/131.3 194008743'),['194008743','194014169']);
  assert.deepEqual(changesets(''),[]);
  for(const bad of ['0','12e3','1,2,3,4,5,6','https://example.org/changeset/2','https://www.openstreetmap.org/way/1'])
    assert.equal(changesets(bad),null);
});

test('public issue draft separates the selected point from the camera and omits embed parameters',()=>{
  const result=draft({x:0,z:0,view:'https://example.org/?private=1#view=1,2&time=1000',type:'Bangunan',name:'A & B',description:'Tambah #1 + #2',credit:'Tim lokal',ids:['194014169'],source:'https://example.com/foto'});
  const url=new URL(result.url);
  assert.equal(url.origin+url.pathname,'https://github.com/indomap/indomap.github.io/issues/new');
  assert.equal(url.searchParams.get('title'),'[Bangunan] A & B');
  assert.equal(url.searchParams.get('body'),result.body);
  assert.match(result.body,/-6.181184, 106.835147/);
  assert.match(result.body,/indomap.github.io\/#view=1,2&time=1000/);
  assert.match(result.body,/^OSM changesets: 194014169$/m);
  assert.ok(!result.body.includes('private'));
  assert.ok(result.body.includes('Tim lokal'));
});
