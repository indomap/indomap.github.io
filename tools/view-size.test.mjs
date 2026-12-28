import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { browserZoom, hudScale } from '../src/view-size.js';

// A maximised window on a 1920 × 1080 display.
const chrome=(scale,zoom,more={})=>({engine:'chromium',windows:true,dpr:scale*zoom,
  inner:Math.round(1920/scale/zoom),outer:Math.round(1920/scale)+16,screen:1080/scale,avail:1032/scale,bar:0,...more});
// Firefox stores the ratio as 60 divided by a whole number.
const ff=(scale,zoom,{bar=0,taskbar=48,...more}={})=>{
  const dpr=60/Math.round(60/(scale*zoom)),css=n=>Math.round(n/dpr);
  return {engine:'firefox',windows:true,dpr,inner:css(1920),outer:css(1936),screen:css(1080),
    avail:css(1080-taskbar*scale),bar:Math.round(bar*scale)/dpr,...more};
};

test('browser zoom is told apart from the display scaling of the system',()=>{
  for(const scale of [1,1.25,1.5,2])for(const zoom of [.5,.8,.9,1,1.1,1.25,1.5,2,3])
    assert.equal(browserZoom(chrome(scale,zoom)),zoom,`Chrome ${scale} ${zoom}`);
  for(const scale of [1,1.25,1.5,2])for(const zoom of [.5,.8,.9,1,1.1,1.2,1.5,2,3])
    assert.equal(browserZoom(ff(scale,zoom,{bar:17})),zoom,`Firefox ${scale} ${zoom}`);
  // Hidden scrollbars leave the taskbar.
  assert.equal(browserZoom(ff(1,1.5)),1.5);
  assert.equal(browserZoom(ff(1.5,1)),1);
  // With neither there is only the ratio, and a usual one counts as no zoom.
  assert.equal(browserZoom(ff(1.5,1,{taskbar:0})),1);
  assert.equal(browserZoom(ff(1,1.1,{taskbar:0})),1.1);
  // Docked tools narrow the page but don't zoom it.
  assert.equal(browserZoom(chrome(1,1,{inner:1200})),1);
  const mac={engine:'safari',mac:true,dpr:2,outer:1440};
  assert.equal(browserZoom({...mac,inner:1440}),1);
  assert.equal(browserZoom({...mac,inner:960}),1.5);
  assert.equal(browserZoom({...mac,inner:1080}),1);
});

function loadPage({width=1920,height=900,dpr=1,coarse=false,userAgent=''}={}){
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const script=html.match(/<!-- view-size:start -->\s*<script>(.*?)<\/script>/s)[1];
  const media={mediaText:'(max-width: 1420px)'},body={style:{}},vars=new Map();
  const events=new EventTarget();
  let changeScale;
  const page={
    navigator:{platform:'Win32',userAgent},screen:{width,height},devicePixelRatio:dpr,innerWidth:width,innerHeight:height,
    document:{body,styleSheets:[{cssRules:[{media}]}],documentElement:{style:{
      setProperty:(key,value)=>vars.set(key,value),removeProperty:key=>vars.delete(key)
    }}},
    Event,addEventListener:events.addEventListener.bind(events),dispatchEvent:events.dispatchEvent.bind(events),
    matchMedia:query=>query==='(pointer: coarse)'?{matches:coarse}:{addEventListener:(_,fn)=>{changeScale=fn;}}
  };
  runInNewContext(script,page);
  return {page,media,body,vars,events,changeScale};
}

test('Windows keeps the same physical layout across display scales and browser zoom',()=>{
  const {page,media,body,vars,events,changeScale}=loadPage();
  for(const [scale,zoom] of [[1,1],[1.5,1],[1.25,1.2],[2,1],[1,1]]){
    const ratio=scale*zoom;
    Object.assign(page,{devicePixelRatio:ratio,innerWidth:1920/ratio,innerHeight:900/ratio});
    events.dispatchEvent(new Event('resize'));
    const view=page.dioramaView;
    assert.equal(view.w,1920);
    assert.equal(view.h,900);
    const mapWidth=164*vars.get('--hud-scale')*Number(body.style.zoom||1)*ratio;
    assert.ok(Math.abs(mapWidth-164*hudScale)<.01);
    assert.equal(page.innerWidth/2*view.zoom,960);
    assert.ok(Math.abs(parseFloat(media.mediaText.split(':')[1])*ratio-1420)<.01);
  }
  // The window keeps its CSS dimensions when moved between displays.
  page.devicePixelRatio=1.5;
  changeScale();
  assert.equal(page.dioramaView.w,2880);
  assert.equal(page.dioramaView.zoom,1.5);
});

test('a high-density phone keeps mobile layout with a mouse and in landscape',()=>{
  const {page,vars,media,events}=loadPage({width:402,height:874,dpr:3});
  const view=page.dioramaView;
  assert.equal(view.w,402);
  assert.equal(view.zoom,1);
  assert.equal(view.hudScale,1);
  assert.equal(vars.get('--hud-scale'),1);
  assert.equal(media.mediaText,'(max-width: 1420px)');
  Object.assign(page,{innerWidth:874,innerHeight:402});
  Object.assign(page.screen,{width:874,height:402});
  events.dispatchEvent(new Event('resize'));
  assert.equal(view.w,874);
  assert.equal(view.h,402);
  assert.equal(loadPage({width:800,height:1200,dpr:2,userAgent:'Android'}).page.dioramaView.hudScale,1);
});

test('a Windows touchscreen keeps desktop scaling even in a narrow window',()=>{
  const {page,events}=loadPage({width:1280,height:720,dpr:1.5,coarse:true});
  page.innerWidth=402;
  events.dispatchEvent(new Event('resize'));
  assert.equal(page.dioramaView.zoom,1.5);
  assert.equal(page.dioramaView.hudScale,hudScale);
});

test('the page undoes the zoom before the first paint and keeps no raw viewport units',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.match(html,/<!-- view-size:start -->\n<script>.*dioramaView.*<\/script>\n<!-- view-size:end -->/);
  assert.ok(html.indexOf('view-size:end')<html.indexOf('<canvas id="c">'));
  const css=html.slice(html.indexOf('<style>'),html.indexOf('</style>')).replace(/:root\{--vw[^}]*\}/,'');
  assert.doesNotMatch(css,/\d(?:vw|vh|dvh)\b/);
});
