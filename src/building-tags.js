import tags from './building-tags.json' with {type:'json'};
import {Color} from 'three';
const cache=new WeakMap();
const palette={yellow:'#d7ac46',orange:'#c6652b',maroon:'#743637',salmon:'#df826c',silver:'#c0c0c0',red:'#a54935',blue:'#486e98',green:'#538266',grey:'#8b8b88',gray:'#8b8b88',brown:'#80553c',black:'#414143',white:'#eceae1'};
export function attributes(row){
  const [fields,way,offset,overlap,name,kind,raw,levels,roof,tint,material]=row;
  const metres=/^(\d+(?:\.\d+)?)\s*m?$/.exec(raw)?.[1];
  const measured=metres>=2&&metres<=400;
  const floors=/^\d+$/.test(levels)&&+levels>0&&+levels<=100?+levels:null;
  const height=measured?Number(metres):floors?floors*3.4:fields[5]/10;
  const hex=/^#[a-f\d]{6}$/i.test(tint)?tint:palette[tint.toLowerCase()];
  return {way,offset,overlap,name,kind,roof,material,floors,height,source:measured?'height':floors?'building:levels':'model',
    color:typeof hex==='string'?new Color(hex).toArray():null};
}
export function tagsFor(id,blocks){
  if(!Object.hasOwn(tags,id))return;
  if(cache.has(blocks))return cache.get(blocks);
  const result=new Map();
  for(const row of tags[id]){
    const fields=row[0];
    let index=-1;
    for(let j=0;j<blocks.length;j+=6){
      if(blocks[j]!==fields[0]||!fields.every((v,k)=>v===blocks[j+k]))continue;
      if(index>=0){index=-1;break;}
      index=j;
    }
    if(index>=0)result.set(index,attributes(row));
  }
  cache.set(blocks,result);
  return result;
}
