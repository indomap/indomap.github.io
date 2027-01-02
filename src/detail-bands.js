// Each band covers 256 columns of the 2048 m local detail grid.
const band=x=>Math.floor(x/524288);
export function splitBands(records){
  const bands=new Map();
  for(const [kind,rows] of Object.entries(records))for(const row of rows){
    const key=band(row[1]);
    if(!bands.has(key))bands.set(key,{});
    (bands.get(key)[kind]??=[]).push(row);
  }
  return bands;
}

export async function recordsIn(bounds,loaders){
  const jobs=[];
  for(let key=band(bounds[0]);key<=band(bounds[2]);key++){
    if(loaders[key])jobs.push(loaders[key]().then(read=>read(bounds)));
  }
  return (await Promise.all(jobs)).flat();
}


// Metres east and north, like the source tile. Only index on first close view.
const cell=x=>Math.floor(x/2048);
export function indexRecords(records){
  let grid;
  return function read([west,south,east,north]){
    if(!grid){
      grid=new Map();
      for(const [kind,rows] of Object.entries(records))for(const row of rows){
        const key=cell(row[1])+','+cell(row[2]);
        if(!grid.has(key))grid.set(key,[]);
        grid.get(key).push([kind,...row]);
      }
    }
    const out=[];
    for(let i=cell(west);i<=cell(east);i++)for(let j=cell(south);j<=cell(north);j++){
      for(const r of grid.get(i+','+j)??[]){
        if(r[2]>=west&&r[2]<east&&r[3]>=south&&r[3]<north)out.push(r);
      }
    }
    return out;
  };
}

export function bandLoader(load){
  let ready;
  return ()=>ready??=load().then(m=>indexRecords(m.default));
}
