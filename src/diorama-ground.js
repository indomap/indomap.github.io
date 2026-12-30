import * as THREE from 'three';
import {groundMaterial,texGroundMaterial} from './shaders.js';
import {dataUrl} from './data-base.js';

export const uploadOnce=texture=>{texture.onUpdate=()=>{texture.onUpdate=null;texture.image.data=null;};return texture;};
export function gridTexture({mask,grid:[width,height]}) {
  const grid=new THREE.DataTexture(mask,width,height,THREE.RGFormat);
  grid.magFilter=THREE.LinearFilter;
  grid.minFilter=THREE.LinearMipmapLinearFilter;
  grid.generateMipmaps=true;
  grid.needsUpdate=true;
  return uploadOnce(grid);
}
export const gridFrame=({grid:[width,height,west,south,step]})=>new THREE.Vector4(west,south,width*step,height*step);
const GROUND_A=[[96,109,48,255],[68,92,40,255],[153,147,87,255],[156,139,109,255]];
const GROUND_D=[[87,67,206,255],[92,139,207,255],[134,118,247,255],[165,170,235,255]];
// Plain colours at first, the mean of each layer. The pictures follow.
export function loadGround(opened,base,refresh=()=>{}) {
  const layer = (name, means, color) => {
    const size=512,bytes=new Uint8Array(size*size*16),fill=new Uint32Array(bytes.buffer);
    means.forEach((mean,i)=>fill.fill(new Uint32Array(new Uint8Array(mean).buffer)[0],i*size*size,(i+1)*size*size));
    const t = new THREE.DataArrayTexture(bytes,size,size,4);
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.anisotropy = 4; t.needsUpdate = true;
    uploadOnce(t);
    const arrive=async()=>{
      const path=dataUrl('assets/terrain/ground_'+name+'.webp');
      const image = await new THREE.ImageLoader().loadAsync(base?new URL(path,base).href:path);
      const c = document.createElement('canvas');
      c.width = image.width; c.height = image.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(image,0,0);
      t.image.data=new Uint8Array(ctx.getImageData(0,0,c.width,c.height).data.buffer);
      uploadOnce(t);
      t.needsUpdate=true;
      refresh();
    };
    opened.then(arrive).catch(error=>console.warn('Tekstur tanah',error));
    return {value:t};
  };
  return {uGndA:layer('albedo',GROUND_A,true),uGndD:layer('data',GROUND_D,false)};
}

const greens=['#c4d0a8','#d2dcb4','#c8d8a8','#b8bca4','#9aa888','#d8d2c2'];
export function parkMaterial(texture,cls){
  return cls===5?groundMaterial('#a5a7a4',{amt:.24,scale:.24,layer:1,plaza:true})
    :texGroundMaterial(texture,greens[cls],'green',1);
}
