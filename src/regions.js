// The list of regions: names, areas, grids, camera, small maps, menu and labels.
// The app, index.html and the scripts in tools/ all read regions.json, which
// `npm run build` makes from the folders in regions/ (tools/build-regions.mjs),
// together with menu.json, the headings and choices of the menu by province.
//
//   id        the view ID, also used for generated indexes
//   name      above the map, and the heading of its small map
//   menu      the choice in the list of regions, at the top
//   option    or: the id of its own choice in the menu, see menu.json
//   overview  file in data/ with its outline, tiles and grid of `cell` metres
//   tiles     prefix of tiles inside a shared view
//   area      boxes of west, south, east, north where its small map shows
//   isles     or: boxes in degrees around far islands, see build_region.py
//   districts names in raw/adm2.json, and how the app writes them
//   lakeTints local water colours by fragment centre [west, south, east, north, colour]
//   minHeight show a province map from this view height up to its map width
//   view      camera: centre x and z, and the metres that must fit on screen
//   upright   another camera for a tall screen
//   map       width and centre of the small map
//   places    labels: name, longitude, latitude and the height of the view
import regions from './regions.json' with { type: 'json' };
import mountains from './mountains.json' with { type: 'json' };
import groups from './menu.json' with { type: 'json' };

export { regions, mountains };

export function mountainView(id){
  const m=mountains.find(m=>m.id===id);
  if(!m)return;
  // Look back from above the city of Cirebon towards the crater.
  if(id==='ciremai')return [m.x,-m.n,4360,141,12,720,false];
  if(id==='bromo')return [677040,194850,8800,171,11.2,920,false];
  // High enough to look over the rim onto the lake of Kawah Ijen.
  if(id==='ijenMerapi')return [819737,207463,4300,150,38,520,false];
  return [m.x,-m.n,Math.max(2100,m.rise*3.4),id==='gedePangrango'?30:52,28,m.rise*.46];
}

export const regionView=(option,upright=false)=>{
  const r=regions.find(r=>r.view&&(r.option??r.id)===option);
  return r&&(upright&&r.upright||r.view);
};

// The small map for a view of `height` metres around x and z.
const inside=(boxes,x,n)=>boxes?.some(([w,s,e,t])=>x>w&&x<=e&&n>=s&&n<t);
// Adjacent provinces share broad bounding boxes. Test their simplified
// coastlines and inland borders before choosing the map or the road network.
export function containsRegion(region,x,n){
  if(!inside(region.area,x,n))return false;
  return !region.boundary||region.boundary.some(ring=>{
    let hit=false;
    for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2){
      const a=ring[i+1],b=ring[j+1];
      if((a>n)!==(b>n)&&x<ring[i]+(ring[j]-ring[i])*(n-a)/(b-a))hit=!hit;
    }
    return hit;
  });
}
// The western map runs from Ujung Kulon to Cirebon.
const mapped=regions.filter(r=>r.area).reverse(), {width,x:middle}=regions.find(r=>r.id==='java').map, reach=middle+width/2;
export function mapOf(x,z,height) {
  // New regions can overlap the older, broad overview rectangles.
  const province=mapped.find(r=>r.minHeight&&height>=r.minHeight&&height<=r.map.width&&inside(r.area,x,-z));
  if(province)return province.id;
  const local=mapped.find(r=>!r.minHeight&&containsRegion(r,x,-z));
  if(!local&&z < -12000 && x<10000 && height<120000)return 'all';
  // Keep the island group visible even when its full view spans a wide strait.
  if(local?.keepIslands&&height<=Math.max(local.view.width,local.view.height))return local.id;
  if(height>400000)return 'jawa';
  if(height>135000)return x>reach ? 'jawa' : 'java';
  // Open sea belongs to no region: show the island as a whole.
  return local?.id ?? (x>reach ? 'jawa' : x>120000 ? 'java' :
    height>40000||Math.hypot(x+640,z-4900)>20000 ? 'metro' : 'city');
}

// The menu as written into index.html.
const text=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const option=([id,name],indent)=>`${indent}<option value="${id}">${text(name)}</option>\n`;
export const menu={
  primary:()=>regions.filter(r=>r.menu).map(r=>option([r.id,r.menu],'    ')).join(''),
  groups:()=>[...groups,{title:'Gunung',options:mountains.map(m=>
    [m.id,'Gunung '+m.name+(m.id==='ciremai'?' Â· dari Cirebon':'')])}].map(g=>
    `    <optgroup label="${text(g.title)}">\n${g.options.map(o=>option(o,'      ')).join('')}    </optgroup>\n`).join('')
};
export const writeMenu=html=>html.replace(/( *<!-- regions: (\w+) -->\n)[\s\S]*?( *<!-- \/regions -->)/g,(_,open,part,close)=>open+menu[part]()+close);
