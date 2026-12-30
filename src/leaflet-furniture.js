import {fuelCell} from './models/fuel.js';
import {diningCell} from './models/dining.js';
import {roadside,tollModel,signalModel,crossingModel} from './models/roadside.js';

// The diorama batches use world coordinates. Group neighbouring objects so
// signs and their supports share a ground level even on sloping streets.
export function furnish(group,data,inside,height,zoom,detail){
  const near=([x,n])=>inside(x,-n,50);
  function batch(rows,build){
    const cells=new Map();
    for(const item of rows){
      const [x,n]=item.row??item;
      const key=Math.floor(x/96)+','+Math.floor(n/96);
      if(!cells.has(key))cells.set(key,{items:[],y:height(x,-n)});
      cells.get(key).items.push(item);
    }
    for(const {items,y} of cells.values()){
      const part=build(items,detail&&zoom<640);
      part.position.y+=y;
      group.add(part);
    }
  }
  batch(data.fuel.filter(near),fuelCell);
  if(zoom<2100)batch(data.dining.filter(row=>row[4]<3&&near(row)),diningCell);
  batch(['lots','sign','jpo'].flatMap(kind=>data[kind].filter(near).map(row=>({kind,row}))),roadside);
  if(zoom>=1250)return;
  function add(build,row){
    const part=build(...row).group;
    part.position.y+=height(row[0],-row[1]);
    group.add(part);
  }
  for(const row of data.toll)if(near(row))add(tollModel,row);
  for(const row of data.cross)if(near(row))add(crossingModel,row);
  for(const [x,n,arms] of data.signals)if(inside(x,-n,50))for(const arm of arms)add(signalModel,arm);
}
