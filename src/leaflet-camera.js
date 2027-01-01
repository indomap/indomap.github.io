import { KX, KY, LAT0, LON0 } from './jakpus.js';

// Local tangent of Leaflet's spherical Mercator at the centre of the screen.
export function groundView({lat,lng,world,width,height,tilt,bearing=0,camera,fov=50},native=false){
  const perspective=native&&camera==='perspective';
  if(perspective&&(!Number.isFinite(fov)||fov<25||fov>80))return null;
  if(![lat,lng,world,width,height,tilt,bearing].every(Number.isFinite) ||
     Math.abs(lat)>85.1 || Math.abs(lng)>180 || world<256 || world>2**32 ||
     width<=0 || height<=0 || width>32768 || height>32768 || tilt<0 || tilt>(perspective?85:native?60:45))return null;
  const degrees=360/world;
  return {
    x:(lng-LON0)*KX, z:(LAT0-lat)*KY, width:width*degrees*KX,
    height:height*degrees*KY*Math.cos(lat*Math.PI/180), angle:tilt*Math.PI/180,
    bearing:native?bearing%360*Math.PI/180:0,
    ...(perspective?{fov}:{})
  };
}

// Rotate in Mercator pixels. East and south have slightly different local metre scales.
export function positionCamera(camera,view,y){
  const {x,z,width,height,pixels,angle,bearing}=view;
  const sx=width/pixels.x,sz=height/pixels.y,c=Math.cos(bearing),s=Math.sin(bearing);
  const yaw=Math.atan2(s/sz,c/sx),rightX=Math.cos(yaw),rightZ=Math.sin(yaw);
  const vertical=s/sx*rightZ+c/sz*rightX;
  const distance=view.fov?pixels.y/(2*vertical*Math.tan(view.fov*Math.PI/360)):Math.max(10000,height*2);
  const offset=distance*Math.sin(angle);
  camera.position.set(x-offset*rightZ,y+distance*Math.cos(angle),z+offset*rightX);
  camera.rotation.set(angle-Math.PI/2,-yaw,0,'YXZ');
  const right=pixels.x/(2*Math.hypot(c/sx,s/sz));
  const top=pixels.y*Math.cos(angle)/(2*vertical);
  if(view.fov){
    Object.assign(camera,{fov:view.fov,aspect:pixels.x/pixels.y,near:Math.min(1,distance/500),far:distance+Math.hypot(width,height)*3});
    camera.updateProjectionMatrix();
    // Match Mercator pixel scales even when the local east and north axes differ.
    const m=camera.projectionMatrix.elements;
    m[0]=distance/right;
    const skew=s/sx*rightX-c/sz*rightZ;
    m[1]=2*distance*Math.cos(angle)*skew/pixels.y;
    // Apply the same shear to depth so perspective division agrees with
    // Leaflet at diagonal bearings. Preserve the near/far clipping planes.
    m[3]=Math.sin(angle)*skew/vertical;
    m[2]=-m[10]*m[3];
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    return distance;
  }
  Object.assign(camera,{left:-right,right,top,bottom:-top,near:1,far:distance*2});
  camera.updateProjectionMatrix();
  // Remaining component of screen up along the camera's right axis.
  camera.projectionMatrix.elements[1]=2*(s/sx*rightX-c/sz*rightZ)/pixels.y;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  return distance;
}

export function leafletCamera(controls,camera){
  document.body.dataset.leaflet='';
  controls.enabled=false;
  let view;
  window.addEventListener('message',event=>{
    if(event.source!==parent || event.data?.indomap!=='leaflet-view')return;
    const next=groundView(event.data);
    if(next)view=next;
  });
  parent.postMessage({indomap:'leaflet-camera'},'*');
  return {
    get height(){return view?.height;},
    position(){
      if(!view)return;
      const {x,z,height,angle}=view;
      // Keep the eye above towers even at street scale. Ortho zoom is independent.
      const distance=Math.max(1100,height/(2*Math.tan(camera.fov*Math.PI/360)));
      controls.target.set(x,0,z);
      camera.position.set(x,distance*Math.cos(angle),z+distance*Math.sin(angle));
      camera.rotation.set(angle-Math.PI/2,0,0);
    },
    project(ortho){
      ortho.position.copy(camera.position);
      ortho.quaternion.copy(camera.quaternion);
      // Compensate foreshortening so ground markers still match Leaflet.
      ortho.top=view.height*Math.cos(view.angle)/2;
      ortho.bottom=-ortho.top;
      ortho.right=view.width/2;
      ortho.left=-ortho.right;
      ortho.far=camera.far;
      ortho.updateProjectionMatrix();
    }
  };
}
