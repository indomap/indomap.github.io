import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {createBotany} from './materials/botany.js';
import {treeMaterial} from './shaders.js';

export function treeLibrary(renderer){
  const botany = createBotany(renderer);
  const material = treeMaterial(botany.leafAtlas);
  const geometries=[];
  const variants = [0,1,7,6,4,5,11,2,8,9,10,12,13,14,15,3].map(id => {
    const made=[];
    // From all branches to a few cards of leaves, see trees.js. The finer ones
    // are only made once a tree is that close.
    const detail = step => {
      const {wood,leaf} = botany.tree(id,...[[0],[0,true],[1],[2]][step]);
      for (let j=0; j<wood.attributes.uv.count; j++) wood.attributes.uv.setXY(j,-1,0);
      const geometry=leaf ? mergeGeometries([wood,leaf]) : wood;
      geometries.push(geometry);
      return geometry;
    };
    return Object.defineProperties({},Object.fromEntries([0,1,2,3].map(step=>[step,{get:()=>made[step]??=detail(step)}])));
  });
  return {variants,material,dispose(){
    material.dispose();botany.leafAtlas.dispose();
    for(const geometry of geometries)geometry.dispose();
  }};
}
