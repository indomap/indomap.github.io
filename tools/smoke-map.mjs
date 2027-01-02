import {chromium} from 'playwright-core';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';

const base=process.argv[2] ?? 'http://127.0.0.1:8127';
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try {
  await mkdir('raw/smoke',{recursive:true});
  for(const [name,view] of [
    ['monas','-6.17580,106.82748,0,840,48,35'],
    ['surabaya','-7.2458,112.7378,0,310,20,48']
  ]){
    const page=await browser.newPage({viewport:{width:800,height:480},serviceWorkers:'block'});
    const errors=[],tiles=new Set();
    page.on('response',res=>{
      const u=new URL(res.url());
      if(u.origin!==base)return;
      if(res.status()>=400)errors.push(res.status()+' '+u.pathname);
      if(res.ok()&&u.pathname.includes('/tiles/')&&u.pathname.endsWith('.bin.gz'))tiles.add(u.pathname);
    });
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{
      if(/shader error|invalid_operation|context lost/i.test(m.text()))errors.push(m.text());
    });
    await page.addInitScript(()=>{
      localStorage.setItem('jabodetabek.panduan.v1','1');
      // Read the drawing buffer before compositing clears WebGL's default framebuffer.
      const context=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(...args){
        if(args[0]==='webgl2')args[1]={...args[1],preserveDrawingBuffer:true};
        return context.apply(this,args);
      };
    });
    try {
      await page.goto(base+'/#view='+view+'&time=0741&weather=sun',{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>performance.getEntriesByType('resource').some(e=>e.name.includes('/tiles/')),
        null,{timeout:90000});
      await page.waitForFunction(()=>{
        const canvas=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0];
        if(!canvas||canvas.width<240)return false;
        const sample=document.createElement('canvas');
        sample.width=sample.height=32;
        const ctx=sample.getContext('2d');
        ctx.drawImage(canvas,0,0,32,32);
        const {data}=ctx.getImageData(0,0,32,32);
        const colors=new Set();
        for(let i=0;i<data.length;i+=4)if(data[i+3])colors.add((data[i]>>4)*256+(data[i+1]>>4)*16+(data[i+2]>>4));
        return colors.size>=20;
      },null,{polling:500,timeout:60000});
      await page.waitForTimeout(2500);
      assert.ok(tiles.size>0,'No successful tile response for '+name);
      assert.deepEqual(errors,[]);
      console.log(name,tiles.size,'tiles');
    }finally{
      await page.screenshot({path:'raw/smoke/'+name+'.png',timeout:60000});
      await page.close();
    }
  }
}finally{await browser.close();}
