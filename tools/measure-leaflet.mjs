// Run against a built local site. Uses the same optional Playwright setup as measure.mjs.
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright-core');
const browser=await chromium.launch({
  ...(process.env.BROWSER_BIN?{executablePath:process.env.BROWSER_BIN}:{channel:'chrome'}),
  args:['--enable-unsafe-swiftshader']
});
try{
  for(const [width,height,deviceScaleFactor] of [[960,620,1],[390,740,3]]){
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor,serviceWorkers:'block'});
    const session=await page.context().newCDPSession(page);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url());});
    await page.addInitScript(()=>{
      const proto=WebGL2RenderingContext.prototype,clear=proto.clear;
      window.paints=[];
      proto.clear=function(mask){
        if((mask&this.COLOR_BUFFER_BIT)&&!this.getParameter(this.DRAW_FRAMEBUFFER_BINDING))paints.push(performance.now());
        return clear.call(this,mask);
      };
    });
    await page.goto(new URL('leaflet/demo.html?renderer=native',process.argv[2]||'http://127.0.0.1:8080/').href);
    await page.evaluate(()=>{
      window.mapErrors=[];
      layer.on('error tileerror',e=>mapErrors.push(e.error?.message??e.type));
    });
    await page.waitForSelector('body:not(.loading)');
    await page.waitForTimeout(3000);
    // The searchable control replaces the visible select, retaining its events.
    await page.selectOption('#place',{index:1},{force:true});
    await page.waitForTimeout(3000);
    const timing=await page.evaluate(async()=>{
      const start=performance.now(),first=paints[0];
      paints.length=0;
      for(let i=0;i<24;i++){
        map.panBy([i<12?24:-24,0],{animate:false});
        await new Promise(done=>setTimeout(done,100));
      }
      const gaps=paints.slice(1).map((t,i)=>t-paints[i]).sort((a,b)=>b-a);
      return {firstMs:Math.round(first),panFPS:+(paints.length*1000/(performance.now()-start)).toFixed(1),
        longestFrameMs:Math.round(gaps[0]),p95FrameMs:Math.round(gaps[Math.floor(gaps.length*.05)])};
    });
    await session.send('HeapProfiler.collectGarbage');
    const {usedSize}=await session.send('Runtime.getHeapUsage');
    await page.evaluate(()=>{document.getElementById('map').style.display='none';});
    await page.waitForTimeout(500);
    const n=await page.evaluate(()=>paints.length);
    await page.waitForTimeout(1200);
    const hiddenFrames=await page.evaluate(()=>paints.length)-n;
    errors.push(...await page.evaluate(()=>mapErrors));
    if(hiddenFrames)errors.push('Map is still drawing while hidden');
    console.log({width,height,deviceScaleFactor,...timing,jsHeapMiB:Math.round(usedSize/1048576),hiddenFrames,errors});
    if(errors.length)process.exitCode=1;
    await page.close();
  }
}finally{await browser.close();}
