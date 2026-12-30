import { KX, KY, LAT0, LON0 } from './jakpus.js';

// Local tangent of Leaflet's spherical Mercator at the centre of the screen.
export function groundView({lat,lng,world,width,height,tilt}){
  if(![lat,lng,world,width,height,tilt].every(Number.isFinite) ||
     Math.abs(lat)>85.1 || Math.abs(lng)>180 || world<256 || world>2**32 ||
     width<=0 || height<=0 || width>32768 || height>32768 || tilt<0 || tilt>45)return null;
  const degrees=360/world;
  return {
    x:(lng-LON0)*KX, z:(LAT0-lat)*KY, width:width*degrees*KX,
    height:height*degrees*KY*Math.cos(lat*Math.PI/180), angle:tilt*Math.PI/180
  };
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
