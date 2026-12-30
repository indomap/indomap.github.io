// Run after npm run build. Playwright Core and Chrome are only needed for this benchmark.
import {createRequire} from 'node:module';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {chromium}=require(require.resolve('playwright-core',{paths:['.','./raw']}));
const provinces=process.argv.includes('--provinces');
const sumatra=process.argv.includes('--sumatra');
const kalimantan=process.argv.includes('--kalimantan');
const sulawesi=process.argv.includes('--sulawesi');
const malukuPapua=process.argv.includes('--maluku-papua');
const baliNusaTenggara=process.argv.includes('--bali-nusa-tenggara');
const java=process.argv.includes('--java');
const area=java?'java':baliNusaTenggara?'bali-nusa-tenggara':malukuPapua?'maluku-papua':sulawesi?'sulawesi':kalimantan?'kalimantan':sumatra?'sumatra':provinces?'prov':'pilot';
const detail=process.argv.includes('--java-detail');
const output=process.argv.slice(2).find(arg=>!arg.startsWith('--'))??`raw/${detail?'java-detail':area}-bench.json`;
const samples=detail?[
  ['13052-8487',-6.479067,106.798096,'Kab. Bogor'],
  ['13048-8476',-6.238855,106.710202,'Tangerang'],
  ['13058-8478',-6.282541,106.929931,'Bekasi']
]:java?[
  ['jk',-6.175,106.827,'Jakarta'],
  ['banten',-6.12,106.15,'Serang'],
  ['bd',-6.921,107.607,'Bandung'],
  ['cb',-6.716,108.56,'Cirebon'],
  ['semarang',-6.984,110.41,'Semarang'],
  ['jogjasolo',-7.795,110.366,'Yogyakarta'],
  ['surabaya',-7.257,112.75,'Surabaya']
]:baliNusaTenggara?[
  ['bali',-8.657,115.217,'Denpasar'],
  ['lombok',-8.583,116.106,'Mataram'],
  ['sumbawa',-8.453,118.727,'Bima'],
  ['flores',-8.843,121.65,'Ende'],
  ['alor',-8.215,124.515,'Kalabahi'],
  ['sumba',-9.656,120.264,'Waingapu'],
  ['timor',-10.163,123.6,'Kupang']
]:malukuPapua?[
  ['maluku',-3.695,128.182,'Ambon'],
  ['northmaluku',0.792,127.384,'Ternate'],
  ['papua',-2.542,140.706,'Jayapura'],
  ['centralpapua',-3.364,135.495,'Nabire'],
  ['highlandpapua',-4.096,138.945,'Wamena'],
  ['southpapua',-8.493,140.396,'Merauke'],
  ['westpapua',-0.862,134.077,'Manokwari'],
  ['southwestpapua',-0.881,131.284,'Sorong']
]:sulawesi?[
  ['southsulawesi',-5.139,119.413,'Makassar'],
  ['northsulawesi',1.488,124.842,'Manado'],
  ['centralsulawesi',-0.9,119.87,'Palu'],
  ['southeastsulawesi',-3.99,122.517,'Kendari'],
  ['westsulawesi',-2.679,118.89,'Mamuju'],
  ['gorontalo',0.541,123.059,'Gorontalo']
]:kalimantan?[
  ['westkalimantan',-0.026,109.342,'Pontianak'],
  ['centralkalimantan',-2.209,113.916,'Palangka Raya'],
  ['southkalimantan',-3.319,114.59,'Banjarmasin'],
  ['eastkalimantan',-0.502,117.153,'Samarinda'],
  ['northkalimantan',3.302,117.633,'Tarakan']
]:sumatra?[
  ['aceh',5.553,95.318,'Banda Aceh'],
  ['southsumatra',-2.992,104.757,'Palembang'],
  ['bangkabelitung',-2.131,106.116,'Pangkal Pinang'],
  ['riauislands',1.129,104.055,'Batam']
]:provinces?[
  ['lampung',-5.427,105.267,'Bandar Lampung'],
  ['riau',1.666,101.45,'Dumai'],
  ['lampung',-5.11533,105.30888,'Metro'],
  ['riau',0.339,101.023,'Bangkinang']
]:[
  ['lampung',-4.92678,105.21606],
  ['riau',0.534,101.447],
  ['northsumatra',3.586,98.678]
];
const port=18977;
const server=spawn(process.execPath,['tools/serve.mjs'],{env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','inherit']});
const results=[];
let browser;
try{
  await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Server unavailable')})]);
  browser=await chromium.launch({channel:'chrome',args:['--enable-precise-memory-info']});
  for(let round=0;round<3;round++)for(const [region,lat,lon,city] of samples){
    const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true,serviceWorkers:'block'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(!r.ok()&&r.status()!==304)errors.push(r.status()+' '+r.url())});
    await page.addInitScript(()=>{
      performance.setResourceTimingBufferSize(5000);
      let dirty=false;
      window.drawn=[];
      for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){
        const proto=WebGL2RenderingContext.prototype,fn=proto[name];
        proto[name]=function(...args){dirty=true;return fn.apply(this,args)};
      }
      requestAnimationFrame(function frame(t){
        if(dirty)window.drawn.push(t);
        dirty=false;
        requestAnimationFrame(frame);
      });
    });
    await page.goto('http://127.0.0.1:'+port+'/#view='+lat+','+lon+',0,700,20,55&time=1000&weather=sun',{waitUntil:'commit'});
    await page.waitForFunction(id=>performance.getEntriesByType('resource').some(e=>e.name.includes('/tiles/'+id)),region,{timeout:45000});
    const ready=await page.evaluate(id=>Math.round(performance.getEntriesByType('resource').find(e=>e.name.includes('/tiles/'+id)).responseEnd),region);
    await page.waitForTimeout(5000);
    const stats=await page.evaluate(id=>{
      const tiles=performance.getEntriesByType('resource').filter(e=>e.name.includes('/tiles/'+id));
      const gl=document.querySelector('#c').getContext('webgl2');
      const gpu=gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL);
      window.drawn.length=0;
      return {gpu,tiles:tiles.length,bytes:tiles.reduce((sum,e)=>sum+e.encodedBodySize,0),lastTile:Math.round(Math.max(...tiles.map(e=>e.responseEnd)))};
    },region);
    await page.mouse.move(190,440);
    await page.mouse.down();
    const start=Date.now();
    while(Date.now()-start<4000){
      const t=(Date.now()-start)/500;
      await page.mouse.move(190+70*Math.sin(t),440+55*Math.sin(t*2));
      await page.waitForTimeout(16);
    }
    await page.mouse.up();
    const measured=await page.evaluate(()=>{
      const f=window.drawn;
      return {frames:f.length,fps:Math.round((f.length-1)*10000/(f.at(-1)-f[0]))/10,heapMiB:Math.round(performance.memory.usedJSHeapSize/104857.6)/10};
    });
    if(process.argv.includes('--gc')){
      const session=await page.context().newCDPSession(page);
      await session.send('HeapProfiler.collectGarbage');
      const {usedSize}=await session.send('Runtime.getHeapUsage');
      measured.retainedMiB=Math.round(usedSize/104857.6)/10;
      await session.detach();
    }
    assert.deepEqual(errors,[]);
    assert.ok(measured.frames>2&&stats.bytes>0);
    results.push({region,city,round,chrome:browser.version(),ready,...stats,...measured});
    console.log(JSON.stringify(results.at(-1)));
    writeFileSync(output,JSON.stringify(results,null,2));
    await page.close();
  }
}finally{
  server.kill();
  await browser?.close();
}
