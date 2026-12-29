// Wheel deltas can be pixels, lines or pages. Cap large mouse-wheel steps.
export function wheelAngles({deltaX,deltaY,deltaMode}){
  const unit=[1,16,400][deltaMode]??1;
  const angle=v=>Math.max(-.45,Math.min(.45,v*unit*.004));
  return [angle(deltaX),angle(deltaY)];
}

export function dialAngle(x,y,u,v){
  return Math.atan2(x*v-y*u,x*u+y*v);
}

function dial(element,turn,reset){
  let drag=null;
  element.addEventListener('pointerdown',e=>{
    if(e.target!==element||e.button!==0||drag)return;
    const r=element.getBoundingClientRect();
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:r.left+r.width/2,cy:r.top+r.height/2};
    drag.linear=Math.hypot(drag.x-drag.cx,drag.y-drag.cy)<7;
    element.setPointerCapture(e.pointerId);
  });
  element.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    const {x,y,cx,cy}=drag;
    if(!drag.moved&&Math.hypot(e.clientX-x,e.clientY-y)<4)return;
    drag.moved=true;
    element.classList.add('rotating');
    // Near the pivot use horizontal movement instead of flipping by 180°.
    const u=e.clientX-cx,v=e.clientY-cy;
    const angle=drag.linear||Math.min(Math.hypot(x-cx,y-cy),Math.hypot(u,v))<7
      ?(e.clientX-x)*.03:dialAngle(x-cx,y-cy,u,v);
    turn(angle);
    drag.x=e.clientX;
    drag.y=e.clientY;
  });
  element.addEventListener('pointerup',e=>{
    if(drag?.id===e.pointerId&&!drag.moved)reset?.();
  });
  element.addEventListener('lostpointercapture',e=>{
    if(drag?.id===e.pointerId){
      element.classList.remove('rotating');
      drag=null;
    }
  });
  if(reset)element.addEventListener('click',e=>{if(!e.detail)reset();});
}

export function setupRotation(canvas,controls,begin){
  const enabled=()=>controls.enabled&&controls.enableRotate;
  canvas.addEventListener('wheel',e=>{
    if(!enabled()||!e.shiftKey||e.ctrlKey||e.metaKey)return;
    e.preventDefault();
    e.stopImmediatePropagation();
    begin();
    const [turn,tilt]=wheelAngles(e);
    if(turn)controls.rotateLeft(-turn);
    if(tilt)controls.rotateUp(tilt);
  },{capture:true,passive:false});

  function turn(angle){
    if(!enabled())return;
    begin();
    const damping=controls.enableDamping;
    controls.enableDamping=false;
    controls.update();
    controls.rotateLeft(angle==null?controls.getAzimuthalAngle():-angle);
    controls.enableDamping=damping;
  }
  const north=()=>turn(null);
  dial(document.getElementById('compass'),turn,north);
  dial(document.getElementById('mapRing'),turn);
  document.getElementById('mapNorth').onclick=north;
}
