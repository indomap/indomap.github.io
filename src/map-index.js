// Raw catalogs are also used by the Node tools. The browser only decodes
// packed columns for regions that actually request tiles.
export function mapIndex(catalog){
  const paths=new Map(),decoded=new Map();
  for(const [dir,list] of Object.entries(catalog.other??catalog)){
    const kind=dir.split('/map/')[1].split('/')[0];
    for(const id of list.split(' ')){
      const key=kind+'/'+id;
      if(paths.has(key))throw Error('Duplicate city map file '+key);
      paths.set(key,dir);
    }
  }
  return (kind,id)=>{
    const m=catalog.runs&&kind==='tiles'&&/^([a-z]+)([1-9]\d{4})-([1-9]\d{3})$/.exec(id);
    if(!m)return paths.get(kind+'/'+id);
    const prefix=m[1],key=Number(m[2]+m[3]);
    if(!Object.hasOwn(catalog.runs,prefix))return;
    if(!decoded.has(prefix))decoded.set(prefix,JSON.parse(catalog.runs[prefix]));
    const rows=decoded.get(prefix);
    let lo=0,hi=rows.length/3;
    while(lo<hi){
      const mid=(lo+hi)>>>1,i=mid*3;
      if(key<rows[i])hi=mid;
      else if(key>rows[i+1])lo=mid+1;
      else return catalog.dirs[rows[i+2]];
    }
  };
}
