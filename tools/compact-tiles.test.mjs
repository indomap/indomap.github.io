import test from 'node:test';
import assert from 'node:assert/strict';
import {gzipSync,gunzipSync} from 'node:zlib';
import {mkdtempSync,rmSync,readdirSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {compact,compactFolder} from './compact-tiles.mjs';
import {decodeTile} from '../src/metro.js';

test('Pages tiles preserve road vertices and signed building fields in both formats',()=>{
  const x=3749911,y=-403270;
  const roads=Array.from({length:150},(_,i)=>[i%6,[x+i,y-i,x-200+i,y+300-i]]);
  const blocks=Int16Array.from({length:6000},(_,i)=>i%6===0?-i:i);
  for(const meta of [{x,y,roads,count:1000},{x,y,roads:[],count:100},{x,y,roads,count:0}]){
    const header=Buffer.from(JSON.stringify(meta));
    const length=header.length+header.length%2;
    const raw=Buffer.alloc(4+length+12*meta.count,32);
    raw.writeUInt32LE(length);header.copy(raw,4);
    const fields=blocks.slice(0,meta.count*6);
    Buffer.from(fields.buffer).copy(raw,4+length);
    const source=gzipSync(raw),packed=compact(source);
    assert.ok(packed.length<=source.length);
    if(meta.roads.length)assert.ok(packed.length<source.length);
    for(const file of [source,packed]){
      const bytes=gunzipSync(file),end=4+bytes.readUInt32LE();
      const tile=decodeTile(JSON.parse(bytes.toString('utf8',4,end)),Uint8Array.from(bytes).buffer,end,meta.count);
      assert.deepEqual(tile,{...meta,blocks:fields});
    }
  }
});

test('tile cache isolates regions, invalidates changed inputs and recovers from corruption',()=>{
  const cache=mkdtempSync(join(tmpdir(),'map-cache-'));
  try{
    function build(dir,x){
      const header=Buffer.from(JSON.stringify({x,y:7,count:0,roads:[[1,[x,7,x+1,8]]]}));
      const bytes=Buffer.alloc(4+header.length);
      bytes.writeUInt32LE(header.length);
      header.copy(bytes,4);
      const source=gzipSync(bytes);
      const {hit,tiles}=compactFolder(cache,dir,['a'],[source]);
      assert.deepEqual(tiles,[compact(source)]);
      return hit;
    }
    assert.equal(build('one',1),false);
    assert.equal(build('one',1),true);
    writeFileSync(join(cache,readdirSync(cache)[0]),'{}');
    assert.equal(build('one',1),false);
    assert.equal(build('two',1),false);
    assert.equal(build('one',2),false);
    assert.equal(build('two',1),true);
  }finally{rmSync(cache,{recursive:true,force:true});}
});
