// Work in pixels at 100% browser zoom and, on Windows, 100% display scale.
// The body gets the inverse scale. Use view.w and view.h for the viewport
// and multiply pointer positions by view.zoom.
//
// tools/inline-view-size.mjs also puts this file inline in index.html, so that the
// first paint already has the right size. Both copies share one object.

export const hudScale=0.8;
const near=(a,b,part)=>Math.abs(a/b-1)<part;
const chromium=[.25,1/3,.5,2/3,.75,.8,.9,1,1.1,1.25,1.5,1.75,2,2.5,3,4,5];
const firefox=[.3,.5,2/3,.8,.9,1,1.1,1.2,4/3,1.5,1.7,2,2.4,3,4,5];
const safari=[.5,.75,.85,1,1.15,1.25,1.5,1.75,2,2.5,3];

// No browser reports its zoom, and devicePixelRatio also holds the display
// scaling of the system. Split the two with something zoom doesn't change.
export function browserZoom({engine,mac,windows,dpr,inner,outer,screen,avail,bar}){
  const scales=mac?[1,2]:[1,1.25,1.5,1.75,2,2.25,2.5,3,3.5,4];
  if(engine==='safari'){
    // The pixel ratio stays put here, but the outer width does too.
    return safari.find(z=>near(outer/inner,z,.03))??1;
  }
  // Every zoom level that leaves a display scaling the system offers.
  // Firefox rounds the ratio to 60 over a whole number.
  const match=engine==='firefox'?ratio=>Math.abs(60/dpr-60/ratio)<.8:ratio=>near(dpr,ratio,.012);
  const options=(engine==='firefox'?firefox:chromium).flatMap(zoom=>
    scales.filter(scale=>match(scale*zoom)).map(scale=>({zoom,scale})));
  if(!options.length)return 1;
  const closest=error=>options.reduce((a,b)=>error(b)<error(a)?b:a);
  if(engine==='chromium'){
    return outer?closest(o=>Math.abs(Math.log(outer/inner/o.zoom))).zoom:1;
  }
  // Firefox zooms the outer size as well. Its scrollbars and the Windows
  // taskbar keep their size in device pixels.
  const fits=(size,sizes)=>options.filter(o=>sizes.some(s=>Math.abs(size-s*o.scale)<1.6));
  const taskbar=windows?(screen-avail)*dpr:0;
  for(const [size,sizes] of [[bar*dpr,mac?[15,16]:windows?[17]:[12,14]],[taskbar,[48]],[taskbar,[40]]]){
    const found=size>4?fits(size,sizes):[];
    if(found.length===1)return found[0].zoom;
  }
  // No clue left: a usual display scaling means no zoom.
  return (options.find(o=>o.zoom===1)??options.reduce((a,b)=>a.scale<b.scale?a:b)).zoom;
}

function scrollbar(){
  const box=document.createElement('div');
  box.style.cssText='position:fixed;visibility:hidden;width:90px;height:90px;overflow:scroll;scrollbar-width:auto';
  // Outside the body, whose own zoom would change the result.
  document.documentElement.append(box);
  const width=box.offsetWidth-box.clientWidth;
  box.remove();
  return width;
}

function measure(windows){
  // On Windows the ratio combines display scaling and browser zoom.
  if(windows)return devicePixelRatio;
  // In a frame the width of the window says nothing. The map zooms with the page around it.
  if(self!==top&&!('mozInnerScreenX' in window))return 1;
  const engine='mozInnerScreenX' in window?'firefox':/^Apple/.test(navigator.vendor)?'safari':'chromium';
  return browserZoom({engine,mac:/Mac/.test(navigator.platform),windows,
    dpr:devicePixelRatio,inner:innerWidth,outer:outerWidth,screen:screen.height,avail:screen.availHeight,
    bar:engine==='firefox'?scrollbar():0});
}

function create(){
  const view={w:1,h:1,zoom:1,hudScale};
  if(typeof document==='undefined'){
    // Node tests set the window size themselves.
    return Object.defineProperties(view,{w:{get:()=>globalThis.innerWidth},h:{get:()=>globalThis.innerHeight}});
  }
  // Media queries look at the real window, so move their limits instead.
  const queries=[];
  const collect=rules=>{
    for(const rule of rules){
      if(rule.media&&/\d+px/.test(rule.media.mediaText))queries.push([rule,rule.media.mediaText]);
      if(rule.cssRules)collect(rule.cssRules);
    }
  };
  for(const sheet of document.styleSheets)collect(sheet.cssRules);
  const root=document.documentElement.style;
  const windows=/^Win/.test(navigator.platform);
  let applied=1;
  function update(){
    // Use the screen's short edge so rotation and a mouse leave the phone
    // layout intact. A narrow desktop window still respects display scaling.
    const mobile=navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
      || Math.min(screen.width,screen.height)<=480;
    const zoom=mobile?1:measure(windows);
    view.hudScale=mobile?1:hudScale;
    root.setProperty('--hud-scale',view.hudScale);
    Object.assign(view,{zoom,w:innerWidth*zoom,h:innerHeight*zoom});
    if(zoom!==applied){
      document.body.style.zoom=zoom===1?'':1/zoom;
      for(const [rule,text] of queries)
        rule.media.mediaText=text.replace(/([\d.]+)px/g,(_,n)=>(n/zoom).toFixed(3)+'px');
      applied=zoom;
    }
    for(const [name,size] of [['--vw',view.w],['--vh',view.h],['--dvh',view.h]]){
      if(zoom===1)root.removeProperty(name);
      else root.setProperty(name,size/100+'px');
    }
  }
  update();
  // Before any other resize listener reads the size.
  addEventListener('resize',update,{capture:true});
  // Moving to another monitor can change the ratio without a window resize.
  function watchScale(){
    matchMedia('(resolution: '+devicePixelRatio+'dppx)').addEventListener('change',()=>{
      watchScale();
      if(view.zoom!==devicePixelRatio)dispatchEvent(new Event('resize'));
    },{once:true});
  }
  if(windows)watchScale();
  return view;
}

export const view=globalThis.dioramaView??=create();

// Coordinates for controls inside the scaled interface.
export const hudView={
  get w(){return view.w/view.hudScale;},
  get h(){return view.h/view.hudScale;},
  get zoom(){return view.zoom/view.hudScale;}
};
