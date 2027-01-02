// Run after npm run build. Use real WebGL and keep one page alive across trips.
// BROWSER_BIN can point to Chromium if Chrome is not installed.
import {chromium} from 'playwright-core';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const port='9394',base='http://127.0.0.1:'+port+'/';
const server=spawn(process.execPath,['tools/serve.mjs'],{
  cwd:root,env:{...process.env,PORT:port},windowsHide:true
});
const route=[
  ['Jakarta',-6.17539,106.82715],
  ['Bandung',-6.9175,107.6191],
  ['Surabaya',-7.24586,112.7378],
  ['Denpasar',-8.6573,115.216],
  ['Sumenep',-7.009,113.859],
  ['Masalembu',-5.57323,114.41458]
];
let browser;
try{
  await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Server failed');})]);
  browser=await chromium.launch({
    ...(process.env.BROWSER_BIN?{executablePath:process.env.BROWSER_BIN}:{channel:'chrome'}),
    args:['--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1']
  });
  const page=await browser.newPage({viewport:{width:1366,height:768},serviceWorkers:'block'});
  const cdp=await page.context().newCDPSession(page);
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('response',r=>{
    if(r.url().startsWith(base)&&r.status()>=400)errors.push(r.status()+' '+r.url());
  });
  page.on('console',m=>{
    if(m.type()==='warning'&&/belum tersedia/.test(m.text()))errors.push(m.text());
  });
  await page.addInitScript(()=>localStorage.setItem('jabodetabek.panduan.v1','1'));
  const mib=n=>+(n/1048576).toFixed(1);
  for(const [i,[city,lat,lon]] of [...route,...route,route[0]].entries()){
    const hash='#view='+[lat,lon,0,550,20,48].join(',')+'&time=1200&weather=sun';
    if(!i){
      await page.goto(base+hash,{waitUntil:'domcontentloaded'});
      await page.waitForSelector('body:not([data-start])',{timeout:75000});
      await page.evaluate(()=>{
        const options=document.querySelector('#options');
        options.style.display='none';
        options.hidden=false;
        document.querySelector('#renderStats').open=true;
      });
    }else await page.evaluate(hash=>{location.hash=hash;},hash);
    // Allow for flight, late requests and the loading indicator's debounce.
    await page.waitForTimeout(i?3800:7000);
    await page.waitForFunction(()=>!document.querySelector('header h1[data-loading]'));
    await page.waitForTimeout(800);
    await cdp.send('HeapProfiler.collectGarbage');
    const heap=await cdp.send('Runtime.getHeapUsage');
    const stats=await page.locator('#frameStats').textContent();
    console.log(JSON.stringify({i,city,heapMiB:mib(heap.usedSize),backingMiB:mib(heap.backingStorageSize),stats}));
  }
  if(errors.length)throw Error(errors.join('\n'));
}finally{
  server.kill();
  await browser?.close();
}
