import * as THREE from 'three';
import {roadMaterial} from './shaders.js';

// Viaduk lintas Gambir mengikuti jalur peta, dengan ramp di kedua ujung.
function trackHeight(x, north) {
  const ramp = Math.min(THREE.MathUtils.smoothstep(north, 280, 480), 1 - THREE.MathUtils.smoothstep(north, 1840, 2120));
  return 1.3 + (x > -790 && x < -410 ? 10 * ramp : 0);
}

export function addCentralTracks(rails,lines){
  const tracks=rails.map(r=>({pts:r.pts,w:4.2}));
  const viaduct=tracks.filter(r=>r.pts.some((x,i,p)=>!(i%2)&&trackHeight(x,p[i+1])>1.3));
  if(viaduct.length)lines(viaduct.map(r=>({pts:r.pts,w:6.2})),(x,n)=>trackHeight(x,n)-.18,
    new THREE.MeshLambertMaterial({color:'#b2b5b6',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),true);
  if(tracks.length)lines(tracks,trackHeight,roadMaterial('#645a51','rail',5));
}
