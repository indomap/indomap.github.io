// A column of neighbouring z14 tiles usually belongs to the same city.
// Store inclusive runs per region and keep irregular legacy IDs verbatim.
export function packMap(catalog){
  const dirs=[],groups=new Map(),other={};
  for(const [dir,list] of Object.entries(catalog)){
    const index=dirs.push(dir)-1,legacy=[];
    for(const id of list.split(' ')){
      const m=dir.includes('/map/tiles/')&&/^([a-z]+)([1-9]\d{4})-([1-9]\d{3})$/.exec(id);
      if(!m){legacy.push(id);continue;}
      if(!groups.has(m[1]))groups.set(m[1],[]);
      groups.get(m[1]).push([Number(m[2]+m[3]),index]);
    }
    if(legacy.length)other[dir]=legacy.join(' ');
  }
  const runs={};
  for(const [prefix,tiles] of groups){
    tiles.sort((a,b)=>a[0]-b[0]);
    const rows=[];
    for(const [key,index] of tiles){
      const end=rows.at(-2);
      if(end===key)throw Error('Duplicate city map file '+prefix+key);
      if(end+1===key&&rows.at(-1)===index)rows[rows.length-2]=key;
      else rows.push(key,key,index);
    }
    runs[prefix]=JSON.stringify(rows);
  }
  return {dirs,runs,other};
}
