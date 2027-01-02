import {blockGeometry,roofProfile,roofOf,PLAIN} from './building-geometry.js';
import riverbanks from '../regions/riverbanks.json' with {type:'json'};
import { regions } from './regions.js';
import { crossing, overBridges, heightAt } from './relief.js';
import { railLines } from './ribbons.js';
import { serviceApproaches } from '../regions/west-nusa-tenggara/regency-lombok-tengah/crossings.js';
import { covers, kindAt, monthOf } from './cover.js';
import { loadTile, loadVenues, streamDistricts } from './metro.js';
import { addFlyovers, joinDecks, regionalDeck } from './flyovers.js';
import { addIcons } from './models/regional-icons.js';
import { fitSites } from './models/sites.js';
import { walkingBlocks } from './footprints.js';
import { urbanDataFor, urbanTile, mountUrbanLayer } from './city.js';
import { villageDataFor, villageTile, mountVillageLayer } from './village.js';
import { chance, codeAt, lookOf, mappedHouses, looks, plotFinder, typicalHouses } from './houses.js';
import { houseLayer, houseRows } from './models/houses.js';
import {tagsFor} from './building-tags.js';
import {tileDetails} from './tile-details.js';
import { detailLayer, waterHighlights } from './detail-layer.js';
import { annexes, gardenPlan, saltWorks } from './models/village.js';
import { smallBlocks, smallOf } from './small-houses.js';
import { addMouths } from './coast.js';
import { landmarksOf } from './models/regional-models.js';
import { addShore } from './models/ancol.js';
import { addVenues } from './models/venues.js';
import { addPgn, replacePgnBlocks } from './models/pgn.js';
import { planYards, yardLayer } from './models/yards.js';
import { commitInstances } from './viewport.js';
import { PLAIN as PLAIN_TREE, treeDetail, treeGroup } from './trees.js';
import { addMedians, addYards, medianSpots, paved, walkLines, yardsOf } from './pavements.js';
import * as THREE from 'three';
import { fallbackMaterial, fallbackDepth } from './details.js';
import { districtMaterial, groundMaterial, waterMaterial } from './shaders.js';

const widths = [22,20,16,12,9,6,4.5,4.2,9];

// Replace only the old track bed inside the depot. Through lines and the
// approaches on both sides of a long segment must remain connected.
export function clipYard(pts,yard){
  const c=Math.cos(yard.angle),s=Math.sin(yard.angle),parts=[];
  let part=[];
  for(let i=2;i<pts.length;i+=2){
    const x=pts[i-2],n=pts[i-1],dx=pts[i]-x,dn=pts[i+1]-n;
    const a=x-yard.x,b=n+yard.z;
    let lo=0,hi=1;
    for(const [p,d,r] of [[a*c+b*s,dx*c+dn*s,181],[a*s-b*c,dx*s-dn*c,35]]){
      if(Math.abs(d)<1e-8){
        if(Math.abs(p)>r)hi=-1;
      }else{
        const t=(-r-p)/d,u=(r-p)/d;
        lo=Math.max(lo,Math.min(t,u));
        hi=Math.min(hi,Math.max(t,u));
      }
    }
    if(!part.length)part.push(x,n);
    if(lo>=hi)part.push(x+dx,n+dn);
    else{
      if(lo>0)part.push(x+lo*dx,n+lo*dn);
      if(part.length>=4)parts.push(part);
      part=hi<1?[x+hi*dx,n+hi*dn,x+dx,n+dn]:[];
    }
  }
  if(part.length>=4)parts.push(part);
  return parts;
}

// Lapis regional memakai tapak berorientasi. Detail pusat dipertahankan terpisah.
// A temporary occupancy grid keeps trees out of roofs, intersections and
// waterways. Allocate it only while building the nearest district meshes.
// Lines end on whole metres, so where two tiles or regions meet a gap can stay
// between them. Rails reach a little further to close it.
export function lengthen(pts,by) {
  const out=pts.slice(),last=pts.length-2;
  for(const [a,b] of [[0,2],[last,last-2]]){
    const dx=pts[a]-pts[b],dn=pts[a+1]-pts[b+1],length=Math.hypot(dx,dn);
    if(length){out[a]+=dx/length*by;out[a+1]+=dn/length*by;}
  }
  return out;
}
// Tells land from sea within a tile, from the coastlines of all regions.
export function landWithin(rings,[west,south,east,north],inside) {
  const near=rings.map(ring=>{
    const edges=[];
    let coast=false;
    for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2){
      const x=ring[i],n=ring[i+1],u=ring[j],v=ring[j+1];
      // Only these can lie between a place in the tile and the far east.
      if(Math.max(n,v)<south||Math.min(n,v)>north||Math.max(x,u)<west)continue;
      edges.push([x,n,u,v]);
      if(Math.min(x,u)<=east)coast=true;
    }
    return {edges,coast};
  });
  if(!near.some(r=>r.coast)){
    const x=(west+east)/2,n=(south+north)/2,all=rings.some(ring=>inside(ring,x,n));
    return ()=>all;
  }
  return (px,pn)=>near.some(({edges})=>{
    let odd=false;
    for(const [x,n,u,v] of edges)if((n>pn)!==(v>pn)&&px<(u-x)*(pn-n)/(v-n)+x)odd=!odd;
    return odd;
  });
}
// Limit the river test to tiles that intersect the mapped channels.
const channels=Object.values(riverbanks).flatMap(({rings})=>rings.map(ring=>{
  const x=ring.filter((_,i)=>!(i%2)),n=ring.filter((_,i)=>i%2);
  return {ring,w:Math.min(...x),s:Math.min(...n),e:Math.max(...x),n:Math.max(...n)};
}));
export function dryLand(rings,bounds,inside){
  const land=landWithin(rings,bounds,inside);
  const [west,south,east,north]=bounds;
  const nearby=channels.filter(b=>b.w<east&&b.e>west&&b.s<north&&b.n>south);
  if(!nearby.length)return land;
  const wet=landWithin(nearby.map(b=>b.ring),bounds,inside);
  return (x,n)=>land(x,n)&&!wet(x,n);
}

// Leave the exposed walls of Sianok clear. Sample the active terrain only
// inside the canyon, so the detailed and distant tree layers agree.
function bareCliff(x,n){
  if(Math.abs(x+716512)>1450||Math.abs(n-649885)>1450)return false;
  return Math.hypot(heightAt(x+16,-n)-heightAt(x-16,-n),heightAt(x,16-n)-heightAt(x,-16-n))>14;
}

// Where a tree fits: on land, outside of buildings, roads, water and other trees.
function clearings(tile,inside,land) {
  const [west,south,east,north]=tile.bounds;
  const cell=5, cols=Math.ceil((east-west)/cell)+1, rows=Math.ceil((north-south)/cell)+1;
  const occupied=new Uint8Array(cols*rows);
  const col=x=>Math.floor((x-west)/cell), row=n=>Math.floor((n-south)/cell);
  function mark(x,n,r){
    if(x+r<west || x-r>east || n+r<south || n-r>north)return;
    const l=Math.max(0,col(x-r)),right=Math.min(cols,col(x+r)+1);
    const top=Math.min(rows-1,row(n+r));
    for(let y=Math.max(0,row(n-r));y<=top;y++)occupied.fill(1,y*cols+l,y*cols+right);
  }
  for(let i=0;i<tile.blocks.length;i+=6){
    const r=Math.hypot(tile.blocks[i+2],tile.blocks[i+3])/8;
    mark(tile.x+tile.blocks[i]/2,tile.y+tile.blocks[i+1]/2,r);
  }
  const water=tile.water.map(r=>{
    let x0=Infinity,n0=Infinity,x1=-Infinity,n1=-Infinity;
    for(let i=0;i<r.length;i+=2){
      x0=Math.min(x0,r[i]);x1=Math.max(x1,r[i]);
      n0=Math.min(n0,r[i+1]);n1=Math.max(n1,r[i+1]);
    }
    return {r,x0,n0,x1,n1};
  });
  function free(x,n){
    if(x<west || x>east || n<south || n>north)return false;
    const key=row(n)*cols+col(x);
    if(occupied[key] || !land(x,n) || water.some(w=>x>=w.x0 && x<=w.x1 && n>=w.n0 && n<=w.n1 && inside(w.r,x,n)))return false;
    occupied[key]=1;
    return true;
  }
  for(const [cls,pts] of tile.roads){
    for(let j=2;j<pts.length;j+=2){
      const x=pts[j-2],n=pts[j-1],dx=pts[j]-x,dn=pts[j+1]-n;
      const steps=Math.ceil(Math.hypot(dx,dn)/cell);
      for(let i=0;i<steps;i++)mark(x+dx*i/steps,n+dn*i/steps,widths[cls]/2);
      if(j===pts.length-2)mark(pts[j],pts[j+1],widths[cls]/2);
    }
  }
  return free;
}
// The woods and gardens of the land cover, denser than the trees of a street.
const SPACING={3:21,4:30,8:19};
export function groveTrees(tile,inside,land,kindAt) {
  const free=clearings(tile,inside,land),[west,south,east,north]=tile.bounds,out=[];
  const step=19;
  for(let n=Math.ceil(south/step);n*step<north;n++)for(let x=Math.ceil(west/step);x*step<east;x++){
    // The same place always has the same tree.
    let h=Math.imul(x,374761393)+Math.imul(n,668265263);
    h=Math.imul(h^h>>>13,1274126177);h^=h>>>16;
    const e=(x+(h&255)/256)*step,m=(n+(h>>>8&255)/256)*step,gap=SPACING[kindAt(e,m)];
    if(gap&&(h>>>16&255)/256<(step/gap)**2&&free(e,m))out.push(e,m);
  }
  return Float32Array.from(out);
}
export function districtTrees(region, tile, inside, land=()=>true) {
  const trees=[],free=clearings(tile,inside,land),plant=(x,n)=>{if(free(x,n))trees.push([x,n]);};
  const cell=5;
  const island = tile.island;
  const areas = island ? region.land.filter(r => Math.abs(r[0]-tile.x) < 4000 && Math.abs(r[1]-tile.y) < 4000) : tile.green;
  let seed = (tile.x + tile.y) >>> 0;
  const rand = () => (seed = (Math.imul(seed,1664525) + 1013904223) >>> 0)/4294967296;
  for(const [cls,pts] of tile.roads){
    if(cls<1 || cls>5)continue;
    for(let j=2;j<pts.length;j+=2){
      const dx=pts[j]-pts[j-2],dn=pts[j+1]-pts[j-1],len=Math.hypot(dx,dn);
      const spacing=cls===5?34:20;
      for(let k=rand()*spacing;k<len;k+=spacing){
        const off=(rand()<.5?-1:1)*(widths[cls]/2+5+rand()*3);
        plant(pts[j-2]+(k*dx-off*dn)/len,pts[j-1]+(k*dn+off*dx)/len);
      }
    }
  }
  for (const poly of areas) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < poly.length; i += 2) {
      x0 = Math.min(x0,poly[i]); x1 = Math.max(x1,poly[i]);
      y0 = Math.min(y0,poly[i+1]); y1 = Math.max(y1,poly[i+1]);
    }
    const tries = Math.min(3200,(x1-x0)*(y1-y0)/(island ? 290 : 640));
    for (let i = 0; i < tries; i++) {
      const x = x0 + rand()*(x1-x0), y = y0 + rand()*(y1-y0);
      if (inside(poly,x,y))plant(x,y);
    }
  }
  return trees;
}

// Order in tools/build_clusters.py: a block keeps its roof as whole turns of its angle.
export {roofOf};
const joinBlocks=(a,b)=>{const out=new Int16Array(a.length+b.length);out.set(a);out.set(b,a.length);return out;};

export function addDistricts(region, root, world, tall, mats, {surfaces,rail,inside,onDeck,traffic,addPlaces,addWalks,sites,inLot}) {
  // OSM riverbanks across tile boundaries. The cover raster mistakes these
  // broad channels for ponds. Keep their surface above stream centrelines
  // and below roads, leaving the pond mask enabled on the surrounding land.
  for(const {color,rings} of Object.values(riverbanks)){
    surfaces.flat(rings.map(r=>[r]),.72,waterMaterial(2,color,.36,1,true,true),root);
  }
  // Classify fragments by their bounding centres, including split crater lakes.
  const tints=regions.flatMap(r=>r.lakeTints??[]);
  const lakes=new Map();
  function lakeMaterial(ring){
    let west=Infinity,east=-Infinity,south=Infinity,north=-Infinity;
    for(let i=0;i<ring.length;i+=2){
      west=Math.min(west,ring[i]);east=Math.max(east,ring[i]);
      south=Math.min(south,ring[i+1]);north=Math.max(north,ring[i+1]);
    }
    const x=(west+east)/2,n=(south+north)/2;
    const color=tints.find(([w,s,e,t])=>x>=w&&x<e&&n>=s&&n<t)?.[4];
    if(!color)return mats.water;
    if(!lakes.has(color))lakes.set(color,waterMaterial(2,color,.36,1,true));
    return lakes.get(color);
  }
  const yard=sites.find(s=>s.id==='depoDepok');
  addPgn(root, tall);
  const geo = blockGeometry(), material = fallbackMaterial(districtMaterial());
  const size = new THREE.Vector3(), matrix = new THREE.Matrix4();
  return streamDistricts(region.tiles,(tile,viewport,slot)=>{
    const a=tile.landscape ?? tile.ancol;
    if(a){
      if(a.edges.length || a.pier.length)addShore(viewport,world,a);
      mats.sand ??= groundMaterial('#e7ce98',{layer:2,scale:.41,amt:.27});
      mats.paving ??= groundMaterial('#d8c5a3',{layer:3,scale:.26});
      mats.pier ??= groundMaterial('#ad8256',{layer:3,scale:.45});
      mats.pool ??= groundMaterial('#28bdcb',{layer:3,scale:.43,amt:.26});
      surfaces.flat(a.lawn,.31,mats.park,viewport);
      surfaces.flat(a.sand,.4,mats.sand,viewport);
      surfaces.flat(a.pond,.62,mats.water,viewport);
      surfaces.flat(a.deck,.55,mats.paving,viewport);
      surfaces.flat(a.pool,.75,mats.pool,viewport);
      surfaces.flat(a.walk,.84,mats.paving,viewport);
      surfaces.flat(a.pier,1.4,mats.pier,viewport);
    }
    addVenues(tile,slot,viewport,tall,sites);
    const inIcon=addIcons(tile,slot,viewport,tall);
    const city=urbanTile(tile.urbanData,{id:slot.entry.id,bounds:tile.bounds},sites);
    const villageData=villageTile(tile.villageData,{id:slot.entry.id,bounds:tile.bounds},sites),look=a?null:lookOf({id:slot.entry.id,bounds:tile.bounds});
    const lots=city||villageData?(...lot)=>inLot(...lot)||city?.lots(...lot)||villageData?.lots(...lot):inLot;
    const inSite=fitSites(tile,sites,inside,lots);
    // Houses below 80 m2, see src/small-houses.js, and the places they cover.
    let small=null,huts=null;
    const hutKey=(e,n)=>Math.floor(e/4)*1048576+Math.floor(n/4),inHut=(e,n)=>!!huts?.has(hutKey(e,n));
    const closeBy=view=>slot.tier===1&&view.height<(view.eco?1800:4000);
    replacePgnBlocks(tile);
    const roads=[], lines=[[],[],[],[]], decks=[];
    const hasYard=yard && yard.bounds.intersectsBox(new THREE.Box3(
      new THREE.Vector3(tile.bounds[0],0,-tile.bounds[3]),new THREE.Vector3(tile.bounds[2],5,-tile.bounds[1])));
    const { blocks, count, x, y } = tile;
    for (const [i,[cls,pts]] of tile.roads.entries()) {
      const profile=slot.entry.grades?.[i];
      if(profile) {
        decks.push(regionalDeck(pts,profile));
        continue;
      }
      const layer = cls <= 4 ? 0 : cls <= 6 ? 1 : cls - 5;
      if(cls===7 && hasYard){
        for(const part of clipYard(pts,yard))lines[layer].push({pts:part,w:widths[cls]});
      }else if(cls===6 && slot.entry.id==='lombok13485-8598' && sites.some(s=>s.id==='ntSirkuitMandalika'&&s.draw)){
        for(const part of serviceApproaches(pts))lines[layer].push({pts:part,w:widths[cls]});
      }else lines[layer].push({pts,w:widths[cls]});
      if (cls < 5) roads.push({pts,cls,flow:slot.entry.flow?.[i]});
    }
    const local={level:()=>slot.tier<3?1:0};
    // Over a gorge the line rises from the ground to its bridge.
    const level=(rows,y,road)=>{
      const over=rows.map(r=>({...r,pts:overBridges(r.pts)}));
      return over.some((r,i)=>r.pts!==rows[i].pts)?[over,(x,n)=>y+crossing(x,n,road)]:[rows,y];
    };
    const joined=decks.length?joinDecks(decks,lines[0]):[];
    surfaces.lines(...level(lines[0],1.1,true),mats.major,false,viewport);
    surfaces.lines(...level(lines[1],.9,true),mats.minor,false,viewport,local);
    surfaces.lines(...level(railLines(lines[2]).map(r=>({...r,pts:lengthen(r.pts,2)})),1.3),rail,false,viewport);
    if(mats.walk){
      const near=view=>slot.tier===1&&paved(view);
      surfaces.lines(...level(walkLines(lines[0]),.8,true),mats.walk,false,viewport,{level:view=>near(view)?1:0});
      addMedians(world,viewport,medianSpots(lines[0],onDeck),near);
      addYards(world,viewport,yardsOf(blocks,x,y),near);
    }
    // Keep stream centrelines below the mapped water polygons.
    surfaces.lines(lines[3],.5,mats.river,false,viewport);
    surfaces.flat(tile.green.map(p=>[p]),.3,mats.park,viewport);
    if(tints.some(([w,s,e,n])=>tile.bounds[0]<e&&tile.bounds[2]>w&&tile.bounds[1]<n&&tile.bounds[3]>s)){
      for(const ring of tile.water)surfaces.flat([[ring]],.6,lakeMaterial(ring),viewport);
    }else surfaces.flat(tile.water.map(p=>[p]),.6,mats.water,viewport);
    if(joined.length)addFlyovers(world,viewport,joined);
    const land=dryLand(region.land,tile.bounds,inside);
    const removeRoads=traffic.addRoads(slot.entry.id,roads,decks);
    const removePlaces=tile.places && addPlaces(tile.places);
    const removeUrbanLayer=mountUrbanLayer(city,viewport,world,addPlaces);
    const removeWalks=tile.walks && addWalks(tile.walks);
    const removeMouths=addMouths(slot.entry.id,tile.bounds,tile.water);
    const removeVillageLayer=mountVillageLayer(villageData,look??undefined,viewport,world,addWalks);
    let gone=false;
    const detach=()=>{removeRoads();removePlaces?.();removeUrbanLayer();removeWalks?.();removeVillageLayer();removeMouths();gone=true;};
    const [x0,y0,x1,y1]=tile.bounds;
    const forestBox=new THREE.Box3(new THREE.Vector3(x0,0,-y1),new THREE.Vector3(x1,32,-y0)).expandByScalar(40);
    const details=a?[]:tile.details;
    const facades=!a&&tagsFor(slot.entry.id,tile.blocks);
    if(!a&&(details.length||tile.water.length||facades?.size))viewport.add(world,forestBox.clone().expandByScalar(90),
      ()=>detailLayer(tile,details.concat(waterHighlights(tile.water)),widths,{
        tags:facades,look,sea:(e,n)=>!land(e,n),blocked:(e,z)=>inSite(e,z)||inIcon(e,z)||onDeck(e,-z)
      }),
      {level:view=>slot.tier===1&&view.height<(view.eco?450:1050)?1:0});
    const treeKinds=mats.variants[Math.abs(Math.floor(x/1000)+Math.floor(y/1000))%4];
    viewport.add(world,forestBox,()=>{
      const trees=a?.trees ?? districtTrees(region,tile,inside,land);
      const mesh=treeGroup(treeKinds,mats.tree,trees.length);
      const footprints=slot.entry.venues?.map(row=>row[4]) ?? [];
      mesh.userData.trees=trees.filter(([x,n])=>!onDeck(x,n) && !inIcon(x,-n) && !inSite(x,-n) &&
        !footprints.some(([outer,...holes])=>inside(outer,x,-n) && !holes.some(h=>inside(h,x,-n))));
      mesh.position.set(x,0,-y);
      return mesh;
    },{
      level:view=>a ? (view.height<6200 ? 1 : 0) : slot.tier===1 ? 1 : 0,
      update(mesh,view){
        mesh.begin();
        const trees=mesh.userData.trees;
        let step=tile.landscape && view.height>2500 ? 3 : 1;
        if(view.eco)step=!view.phone || view.height>=2450 ? 3 : view.height<1400 ? 1 : 2;
        for(let i=0;i<trees.length;i+=step){
          const [e,n]=trees[i];
          if(!view.visible(e,10,-n,24,false)||bareCliff(e,n)||inHut(e,n))continue;
          const s=.8+(i%7)*.08;
          mesh.put(matrix.makeScale(s,s,s).setPosition(e-x,0,y-n),view.eco?PLAIN_TREE:treeDetail(view.span(e,6,-n),view.range));
        }
        mesh.end(view.height<6000);
      }
    });

    if(!a){
      viewport.add(world,forestBox,()=>{
        const trees=groveTrees(tile,inside,land,kindAt),mesh=treeGroup(treeKinds,mats.tree,trees.length/2);
        mesh.userData.trees=trees;
        mesh.position.set(x,0,-y);
        return mesh;
      },{
        level:view=>slot.tier===1 && view.height<(view.eco?1500:3400) && covers(tile.bounds) ? 1 : 0,
        update(mesh,view){
          mesh.begin();
          const trees=mesh.userData.trees,step=view.eco||view.height>1700?4:2;
          for(let i=0;i<trees.length;i+=step){
            const e=trees[i],n=trees[i+1];
            if(!view.visible(e,10,-n,24,false)||bareCliff(e,n)||onDeck(e,n)||inIcon(e,-n)||inSite(e,-n)||inHut(e,n))continue;
            const s=.85+(i%14)*.045;
            mesh.put(matrix.makeScale(s,s,s).setPosition(e-x,0,y-n),view.eco?PLAIN_TREE:treeDetail(view.span(e,6,-n),view.range));
          }
          mesh.end(view.height<1800);
        }
      });
    }

    if(look){
      const free=(e,z)=>!land(e,-z)||inSite(e,z);
      viewport.add(world,forestBox,()=>{
        const month=monthOf(),plan=saltWorks(tile,kindAt,free,month>=5&&month<11,look==='madura'&&y<-90000);
        return yardLayer(x,y,plan);
      },{level:view=>slot.tier===1&&view.height<(view.eco?700:1700)&&covers(tile.bounds)?1:0,update:(group,view)=>group.userData.update(view)});
    }
    if(!count&&!look)return detach;
    // The form of the houses in this region, see src/houses.js.
    const typical=look?typicalHouses(tile,look):a?[]:mappedHouses(slot.entry.id,blocks);
    let homes;
    const settle=()=>homes??=(()=>{
      if(!look)return {rows:houseRows(tile,typical,null)};
      const plots=plotFinder(tile,widths,(e,z)=>!land(e,-z)||onDeck(e,-z)||inSite(e,z)),rows=houseRows(tile,typical,look,plots.side);
      const {out,yards}=annexes(rows,look,plots.open,chance);
      return {rows:[...rows,...out],yards,annex:out,plots};
    })();
    const besideHouse=(e,z,more=0)=>settle().annex.some(([,p,n,,w,d])=>Math.abs(p-e)<w+more&&Math.abs(n+z)<d+more);
    // Central Jakarta has mapped parcels with their own grounds.
    if(!a && !tile.island && Math.hypot(x,y)>9000){
      let plan;
      const taken=(e,z)=>!land(e,-z)||onDeck(e,-z)||inIcon(e,z)||inSite(e,z)||look&&besideHouse(e,z);
      const garden=(place,free,rand)=>{
        const more=gardenPlan(place,look,free,rand,monthOf());
        more.boxes.push(...settle().yards);
        return more;
      };
      viewport.add(world,forestBox,()=>yardLayer(x,y,plan??=planYards(small?{...tile,blocks:joinBlocks(blocks,small.blocks)}:tile,widths,inside,taken,look&&garden,look==='baduy',looks[look]?.walls)),{
        level:view=>slot.tier===1 && (!look||small) && view.height<(view.eco?430:950) ? 1 : 0,
        update:(group,view)=>group.userData.update(view)
      });
    }
    const roofs=look&&looks[look].roofs;
    // Blocks and the houses among them that have the form of their region.
    const build=(blocks,typical,rows,{level=()=>slot.tier}={})=>{
      const tags=blocks===tile.blocks?tagsFor(slot.entry.id,blocks):null;
      const special=new Set(typical.map(([j])=>j)),count=blocks.length/6;
      // Batas mencakup sudut bangunan yang menjorok melewati petak dan puncak atap.
      const box=new THREE.Box3();
      // Halls and offices keep the plain colour of their roof.
      const colorOf=j=>tags?.get(j)?.color||roofs&&blocks[j+5]<110&&blocks[j+2]*blocks[j+3]<9600&&roofs[codeAt(blocks[j+4])]||roofOf(blocks[j+4]);
      const farBlock=j=>blocks[j+5]>140 || blocks[j+2]*blocks[j+3]>7680 || j%24===0;
      const large=j=>blocks[j+5]>190 || blocks[j+2]*blocks[j+3]>18000;
      const far=[],largeOnly=[];
      let painted=!!tags?.size;
      for(let j=0;j<blocks.length;j+=6){
        const e=x+blocks[j]/2,z=-y-blocks[j+1]/2;
        const radius=Math.hypot(blocks[j+2],blocks[j+3])/8;
        box.expandByPoint(size.set(e-radius,0,z-radius));
        box.expandByPoint(size.set(e+radius,(tags?.get(j)?.height??blocks[j+5]/10)+4,z+radius));
        if(farBlock(j))far.push(j);
        if(large(j))largeOnly.push(j);
        painted||=!!roofOf(blocks[j+4]);
      }
      // Before the plain blocks, which leave out these houses while they stand.
      const houses=typical.length?viewport.add(tall,box.clone().expandByScalar(6),()=>houseLayer(x,y,rows()),{
        scaled:true,level:view=>slot.tier===1&&view.height<(view.eco?850:1700)?1:0,update:(group,view)=>group.userData.update(view)
      }):null;
      viewport.add(tall,box,mode=>{
        const capacity=mode===3 ? largeOnly.length : mode===2 ? far.length : count;
        const shaped=tags?.size&&Array.from(tags.values()).some(t=>roofProfile(t.roof));
        const mesh=new THREE.InstancedMesh(shaped?blockGeometry(capacity):geo,material,capacity);
        if(shaped)mesh.addEventListener('dispose',()=>mesh.geometry.dispose());
        mesh.position.set(x,0,-y);
        if(painted)mesh.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count*3),3);
        mesh.customDepthMaterial=fallbackDepth;
        mesh.receiveShadow=true;
        mesh.userData.mode=mode;
        if(tags?.size)mesh.userData.tags=[];
        const solid=walkingBlocks(blocks,x,-y,tags);
        mesh.userData.solid=(u,v,h)=>u>=box.min.x-1&&u<=box.max.x+1&&v>=box.min.z-1&&v<=box.max.z+1&&solid(u,v,h);
        return mesh;
      },{
        scaled:true, level,
        update(mesh,view){
          mesh.castShadow=view.height<6000;
          const full=view.contains(box),drawn=!!houses?.object;
          if(mesh.userData.full && full && mesh.userData.drawn===drawn)return;
          mesh.userData.drawn=drawn;
          mesh.userData.full=full;
          mesh.count=0;
          // Reuse the tile's sparse LOD lists on every camera movement.
          const indices=mesh.userData.mode===3?largeOnly:mesh.userData.mode===2?far:null;
          const profile=mesh.geometry.attributes.aProfile;
          const length=indices?.length??count;
          for(let i=0;i<length;i++){
            const j=indices?indices[i]:6*i;
            if(drawn && special.has(j))continue;
            const e=blocks[j]/2,z=-blocks[j+1]/2,h=tags?.get(j)?.height??blocks[j+5]/10;
            let w=blocks[j+2]/4, d=blocks[j+3]/4, angle=blocks[j+4]/1000;
            if(!full&&!view.visible(x+e,h/2,z-y,.5*Math.sqrt(w*w+d*d+h*h)+4))continue;
            if(d>w){[w,d]=[d,w];angle+=Math.PI/2;}
            matrix.makeRotationY(angle).scale(size.set(w,h,d)).setPosition(e,0,z);
            if(mesh.userData.tags)mesh.userData.tags[mesh.count]=tags.get(j);
            if(profile.isInstancedBufferAttribute)profile.setX(mesh.count,roofProfile(tags.get(j)?.roof));
            mesh.instanceColor?.set(colorOf(j) ?? PLAIN,mesh.count*3);
            mesh.setMatrixAt(mesh.count++,matrix);
          }
          if(profile.isInstancedBufferAttribute)profile.needsUpdate=true;
          commitInstances(mesh);
        }
      });
    };
    if(count)slot.roofs={x,y,blocks};
    if(count)build(blocks,typical,()=>settle().rows);
    if(look){
      // The small houses come once the camera is close, and fit around the rest.
      let asked=false;
      viewport.add(world,forestBox,()=>new THREE.Group(),{level(view){
        if(!asked&&closeBy(view)){
          asked=true;
          smallOf(slot.entry).then(bytes=>{
            if(gone)return;
            const own={...tile,blocks:bytes?smallBlocks(bytes,slot.entry,tile):new Int16Array(0),places:null};
            own.count=own.blocks.length/6;
            fitSites(own,sites,inside,lots);
            own.blocks=own.blocks.filter((_,i)=>{
              const j=i-i%6;
              return !besideHouse(x+own.blocks[j]/2,-y-own.blocks[j+1]/2,4);
            });
            small=own;
            huts=new Set();
            for(let j=0;j<own.blocks.length;j+=6)for(const u of [-4,0,4])for(const v of [-4,0,4])huts.add(hutKey(x+own.blocks[j]/2+u,y+own.blocks[j+1]/2+v));
            if(own.blocks.length){
              const forms=typicalHouses(own,look,true);
              build(own.blocks,forms,()=>houseRows(own,forms,look,settle().plots.side),{level:view=>closeBy(view)?1:0});
            }
            viewport.waiting=true;
          });
        }
        return 0;
      }});
    }
    return detach;
  },async(entry,signal)=>{
    // The landmarks come first: they decide which buildings of the tile stay.
    const [tile,urbanData,villageData]=await Promise.all([
      loadTile(entry,signal),urbanDataFor(entry),villageDataFor(entry),
      loadVenues(entry),landmarksOf(entry,sites)
    ]);
    if(!signal.aborted&&!tile.landscape&&!tile.ancol){
      try{tile.details=await tileDetails(tile.bounds);}
      catch(error){console.warn('Detail petak belum tersedia',error);tile.details=[];}
    }
    tile.urbanData=urbanData;
    tile.villageData=villageData;
    return tile;
  });
}
