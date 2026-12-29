import test from 'node:test';
import assert from 'node:assert/strict';
import { searchPlaces } from '../src/place-search.js';

test('online search encodes the query and only returns named Indonesian points',async t=>{
  const signal=new AbortController().signal;
  const point={properties:{countrycode:'ID',name:'Bakso',district:'Menteng',city:'Jakarta',state:'Jakarta'},
    geometry:{type:'Point',coordinates:[106.83,-6.2]}};
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    assert.equal(url.searchParams.get('q'),'Bakso & Soto');
    assert.equal(url.searchParams.has('lon'),false);
    assert.equal(options.signal,signal);
    assert.equal(options.referrerPolicy,'no-referrer');
    return Response.json({features:[point,null,{...point,properties:{name:'Elsewhere',countrycode:'MY'}},
      {...point,geometry:{type:'Point',coordinates:[null,0]}},{...point,properties:{countrycode:'ID'}}]});
  });
  assert.deepEqual(await searchPlaces(' Bakso & Soto ',signal),
    [{name:'Bakso',address:'Menteng, Jakarta',lon:106.83,lat:-6.2}]);
});

test('empty results are distinct from provider errors',async t=>{
  const api=t.mock.method(globalThis,'fetch',async()=>Response.json({features:[]}));
  assert.deepEqual(await searchPlaces('Missing'),[]);
  api.mock.mockImplementation(async()=>new Response(null,{status:429}));
  await assert.rejects(searchPlaces('Missing'),/Search failed/);
});
