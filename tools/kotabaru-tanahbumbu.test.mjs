import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ordered, registered, resolveLandmarks} from '../src/landmark-list.js';
import {siteCatalog} from '../src/models/sites.js';

const root=new URL('../regions/south-kalimantan/',import.meta.url);
const ids=['siringLaut','pantaiGedambaan','bukitMamake','pulauSembilan','masjidAlFalah','pantaiPagatan','museumPagatan'];

test('Kotabaru and Tanah Bumbu stories have independent destinations in both languages',()=>{
  const places=ordered(resolveLandmarks(registered(),siteCatalog({stops:{}})));
  const seen=new Set();
  for(const folder of ['regency-kotabaru','regency-tanah-bumbu']){
    const stories=JSON.parse(readFileSync(new URL(folder+'/stories.json',root))).southkalimantan;
    for(const [id,row] of Object.entries(stories)){
      assert.ok(ids.includes(id),id);
      const place=places.find(p=>p.id===id);
      assert.equal(place?.city,'southkalimantan',id);
      seen.add(place.view.slice(0,2).join());
      for(const lang of ['id','en']){
        const count=row[lang].trim().split(/\s+/).length;
        assert.ok(count>=40&&count<=80,`${id} ${lang} ${count}`);
      }
    }
  }
  assert.equal(seen.size,ids.length);
});
