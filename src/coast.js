import * as THREE from 'three';
import { KIND, covers, kindAt } from './cover.js';
import { NOISE } from './materials/architecture.js';

// How far up the sand the water stands, in the heights of the slope below. At
// the lowest water of the day, and without data, the sea is where it was built.
const LOW=-4.72,water={uLevel:{value:LOW}};
export const seaLevel=metres=>{water.uLevel.value=LOW+Math.min(2.8,Math.max(0,metres));};

// Beaches: the land ends in a wall down to the sea bed. This lays a slope of
// sand over it that runs out below the water, wider here and narrower there, or
// mud where mangroves and fish ponds reach the sea. Ports keep their quays, and
// Ancol has a beach of its own. The width and the colour are estimates.
const SQUARE=6144, STEP=18;
const quays=[[-14000,3500,14500,16000],...[[112.73,-7.195,4000],[112.655,-7.16,2500],[110.425,-6.945,2600],[106,-5.93,1800],[106.02,-5.99,3000],[108.573,-6.715,1000],
  [128.6588,-3.57534,240],[138.138234,-5.522402,650],[140.71345,-2.59458,630],[104.041595,.981541,830],[119.4055,-5.1435,510],[109,-7.74,1500],[114.4,-8.14,900],[113.215,-7.735,900]].map(([lon,lat,r])=>{
  const x=(lon-106.83514670871315)*110672.82753326274,n=(lat+6.181184035345233)*110540;
  return [x-r,n-r,x+r,n+r];
})];
const quay=(x,n)=>quays.some(([w,s,e,t])=>x>w&&x<e&&n>s&&n<t);
const within=(r,x,n)=>{
  let odd=false;
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>n)!==(r[j+1]>n)&&x<(r[j]-r[i])*(n-r[i+1])/(r[j+1]-r[i+1])+r[i])odd=!odd;
  return odd;
};

// Rivers of the map tiles in use, so that their water, not sand, goes down
// to the sea at a mouth.
const rivers=new Map(),changes=new Map();
let look=()=>{};
export function addMouths(id,bounds,water) {
  if(!water.length)return ()=>{};
  const boxed=water.map(ring=>{
    const box=[Infinity,Infinity,-Infinity,-Infinity];
    for(let i=0;i<ring.length;i+=2){
      box[0]=Math.min(box[0],ring[i]);box[1]=Math.min(box[1],ring[i+1]);box[2]=Math.max(box[2],ring[i]);box[3]=Math.max(box[3],ring[i+1]);
    }
    return {ring,box};
  });
  rivers.set(id,boxed);
  const [w,s,e,n]=bounds.map(v=>Math.floor(v/SQUARE));
  for(let i=w;i<=e;i++)for(let j=s;j<=n;j++)changes.set(i+','+j,(changes.get(i+','+j)??0)+1);
  look();
  return ()=>{rivers.delete(id);};
}

// The edges of all outlines by the square they pass through.
export function coastSquares(rings) {
  const squares=new Map();
  const all=rings.map(ring=>{
    let area=0;
    const box=[Infinity,Infinity,-Infinity,-Infinity],n=ring.length;
    for(let i=0;i<n;i+=2){
      const j=(i+2)%n;
      area+=ring[i]*ring[j+1]-ring[j]*ring[i+1];
      box[0]=Math.min(box[0],ring[i]);box[1]=Math.min(box[1],ring[i+1]);box[2]=Math.max(box[2],ring[i]);box[3]=Math.max(box[3],ring[i+1]);
    }
    return {ring,box,out:area>0?1:-1};
  });
  all.forEach(({ring},which)=>{for(let i=0;i<ring.length;i+=2){
    const j=(i+2)%ring.length,x=ring[i],n=ring[i+1],dx=ring[j]-x,dn=ring[j+1]-n,steps=Math.ceil(Math.hypot(dx,dn)/1000)||1;
    let last;
    for(let k=0;k<=steps;k++){
      const key=Math.floor((x+dx*k/steps)/SQUARE)+','+Math.floor((n+dn*k/steps)/SQUARE);
      if(key===last)continue;
      last=key;
      if(!squares.has(key))squares.set(key,new Set());
      squares.get(key).add(which*1e6+i/2);
    }
  }});
  return {all,squares};
}

// A place on the outline some metres before or after a point on edge i.
function walk(ring,i,t,by) {
  const n=ring.length;
  for(let guard=0;guard<40;guard++){
    const j=(i+2)%n,dx=ring[j]-ring[i],dn=ring[j+1]-ring[i+1],length=Math.hypot(dx,dn),at=t*length+by;
    if(at>=0&&at<=length||!length&&guard>38)return [ring[i]+dx*(length?at/length:0),ring[i+1]+dn*(length?at/length:0)];
    if(at<0){by=at;i=(i-2+n)%n;t=1;}
    else{by=at-length;i=j;t=0;}
  }
  return [ring[i],ring[i+1]];
}
const wave=(x,n)=>.5+.25*Math.sin(x*.011+n*.007)+.25*Math.sin(n*.019-x*.023);
const river=[0x0c4058,0x0b3d56,0x0a3a54],sand=[0xd9c08d,0xc9ae7a,0x9c8860],south=[0xb3a488,0x998a6f,0x75695a],mud=[0x8f8566,0x7b7053,0x5d573f],shallow=0x3f7f83,deep=0x0b485f;

// Bounds of OSM beach polygons on Padar. The headlands between them
// remain exposed rock. Allow one sampling step at the ends of each bay.
const pink=[0xe0a997,0xd09687,0xa5776e],black=[0x534c48,0x46423e,0x383838];
const padarBeaches=[
  [1411840,-274323,1412346,-274039],[1407715,-275930,1407883,-275560],
  [1409873,-273737,1410160,-273445],[1410866,-271577,1411529,-271247],
  [1410552,-273753,1411011,-273444],[1405738,-274815,1406091,-274532,pink],
  [1405743,-274992,1405797,-274951],[1406201,-274629,1407284,-274065,pink],
  [1408873,-273887,1409462,-273739],[1406528,-275841,1407317,-275401,black],
  [1407631,-274064,1408273,-273449],[1407757,-275474,1407836,-275105],
  [1406063,-275701,1406213,-275266]
];

// Vertices above -1 follow the ground, those below count from the sea, which
// lies at -5 (see RELIEF_SKIRT in relief.js).
export function beachGeometry({all,squares},key,kind=()=>0) {
  const [cx,cn]=key.split(',').map(Number),ox=(cx+.5)*SQUARE,on=(cn+.5)*SQUARE,pos=[],colors=[],index=[],color=new THREE.Color();
  const surf=[];
  const near=all.filter(({box:b})=>b[0]<ox+SQUARE&&b[2]>ox-SQUARE&&b[1]<on+SQUARE&&b[3]>on-SQUARE);
  const wet=[...rivers.values()].flat().filter(({box:b})=>b[0]<ox+SQUARE&&b[2]>ox-SQUARE&&b[1]<on+SQUARE&&b[3]>on-SQUARE);
  const mouth=(x,n)=>wet.some(({ring,box:b})=>x>b[0]&&x<b[2]&&n>b[1]&&n<b[3]&&within(ring,x,n));
  const cross=({ring,out},i,t)=>{
    const [x,n]=walk(ring,i,t,0),a=walk(ring,i,t,-26),b=walk(ring,i,t,26),dx=b[0]-a[0],dn=b[1]-a[1],length=Math.hypot(dx,dn);
    if(length<8)return null;
    const u=dn/length*out,v=-dx/length*out;
    // Limestone walls meet the water directly. Keep the strips of sand
    // along the coves, away from the vertical walls and offshore stacks.
    if((Math.abs(x-2593667)<2100&&Math.abs(n-620904)<2100)||
       (Math.abs(x-2568147)<3300&&Math.abs(n-700954)<3300)||
       Math.hypot(x-912962,n+292730)<770||Math.hypot(x-953528,n+282067)<350)return null;
    const kelingking=Math.hypot(x-955990,n+284097)<510;
    const diamond=Math.hypot(x-972392,n+286771)<500;
    if(kelingking&&(n< -284211||x>955987)||diamond&&x>972370)return null;
    // The other side of a border between two regions is no sea.
    if(quay(x,n)||near.some(l=>within(l.ring,x+u*34,n+v*34)))return null;
    const inland=kind(x-u*40,n-v*40),muddy=inland===KIND.mangrove||inland===KIND.pond||inland===KIND.salt;
    const open=[6,24,44].some(d=>mouth(x-u*d,n-v*d));
    // The rock shelf at Tanah Lot leaves only a narrow tidal strip.
    const shelf=Math.max(0,Math.min(1,(125-Math.hypot(x-913242,n+269722))/60));
    let beach;
    if(ring[0]===1410013&&ring[1]===-272596){
      const bay=padarBeaches.find(([w,s,e,t])=>x>w-STEP&&x<e+STEP&&n>s-STEP&&n<t+STEP);
      if(!bay)return null;
      beach=bay[4]??sand;
    }
    const tone=beach??(open?river:muddy?mud:shelf>.5?[0x695e53,0x514940,0x423e3a]:v<-.3&&n<-95000?south:sand);
    const wide=((muddy?6:11)+wave(x,n)*(muddy?7:16))*(1-.78*shelf);
    const start=pos.length/3;
    // Round the wet edge without shifting the mapped land or cutting into coves.
    const bend=Math.max(-wide*.22,Math.min(wide*.22,((a[0]+b[0]-2*x)*u+(a[1]+b[1]-2*n)*v)*.22));
    const rim=wide+bend,exposed=!open&&!muddy;
    for(const [off,y,c] of [[-3-wave(n*2.3,x*2.3)*(muddy?4:14),.72,tone[0]],[0,.8,tone[0]],[rim*.55,-2.6,tone[1]],[rim,LOW,tone[2]],[rim+5,-4.9,shallow],[rim+(exposed?36:21),-5.3,deep]]){
      // Sand at the foot of the cliff stays at sea level.
      const level=beach?Math.min(y,-2.8):kelingking||diamond?Math.min(y,-4.18):y;
      pos.push(x+u*off-ox,level,-(n+v*off)+on);
      color.setHex(c);
      colors.push(color.r,color.g,color.b);
      surf.push(exposed?1:0);
    }
    return start;
  };
  for(const id of squares.get(key)??[]){
    const land=all[Math.floor(id/1e6)],{ring,out}=land,i=id%1e6*2,j=(i+2)%ring.length;
    const dx=ring[j]-ring[i],dn=ring[j+1]-ring[i+1],steps=Math.max(1,Math.ceil(Math.hypot(dx,dn)/STEP));
    let last=null,at=-2;
    for(let k=0;k<steps;k++){
      const mx=ring[i]+dx*(k+.5)/steps,mn=ring[i+1]+dn*(k+.5)/steps;
      if(Math.floor(mx/SQUARE)!==cx||Math.floor(mn/SQUARE)!==cn)continue;
      if(at!==k)last=cross(land,i,k/steps);
      const next=cross(land,i,(k+1)/steps);
      if(last!==null&&next!==null)for(let v=0;v<5;v++){
        const [a,b,c,d]=[last+v,last+v+1,next+v,next+v+1];
        if(out>0)index.push(a,b,c,c,b,d);
        else index.push(a,c,b,c,d,b);
      }
      last=next;at=k+1;
    }
  }
  if(!index.length)return null;
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setAttribute('surf',new THREE.Uint8BufferAttribute(surf,1));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return {geo,at:[ox,0,-on]};
}

// `changed` asks for a new picture, also while the camera stands still.
export function addBeaches(rings,viewport,world,changed,clock) {
  look=changed;
  const coast=coastSquares(rings),material=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  material.defines={RELIEF_SKIRT:''};
  material.onBeforeCompile=s=>{
    Object.assign(s.uniforms,water);
    s.uniforms.uSurfTime=clock;
    const vary='varying float vSlope; varying vec3 vBeach;\n';
    s.vertexShader=vary+'attribute float surf;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSlope=position.y;vBeach=vec3(position.xz,surf);');
    s.fragmentShader=vary+NOISE+'uniform float uLevel,uSurfTime;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {
        float deep=uLevel-vSlope,px=fwidth(vSlope)+.02;
        vec2 p=vBeach.xy;
        float detail=1.-smoothstep(1.,6.,max(fwidth(p.x),fwidth(p.y)));
        float swell=vnoise(p*.057+uSurfTime*.14);
        float wash=deep+.09*sin(uSurfTime*1.42+5.*swell)*vBeach.z;
        float wet=smoothstep(-px,px,wash);
        diffuseColor.rgb*=.73+.27*smoothstep(0.,.86,-wash);
        // The ocean plane clips the slope at -5. Match its linear albedo
        // before that intersection, even where the tide covers the sand.
        float depth=clamp((-4.72-vSlope)/.28,0.,1.);
        float fade=smoothstep(.06,.96,depth+.18*(swell-.5)*(1.-depth));
        vec3 shelf=mix(vec3(.07,.32,.29),vec3(.0044,.0212,.0296),fade);
        shelf=mix(shelf,vec3(.004,.065,.105),smoothstep(.3,2.7,deep)*(1.-fade));
        diffuseColor.rgb=mix(diffuseColor.rgb,shelf,wet*vBeach.z);
        float lace=smoothstep(.24,.78,vnoise(p*.48-uSurfTime*.31)+.32*swell);
        // Bands break offshore, then thin as each wave runs up the beach.
        float front=fract(deep*.51+uSurfTime*.19+swell*.34);
        float breaker=(1.-smoothstep(.03,.15+min(px,.12),abs(front-.52)))*
          smoothstep(.16,.8,deep)*(1.-smoothstep(1.25,2.7,deep));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.59,.54),detail*vBeach.z*breaker*lace*.55);
        float foam=1.-smoothstep(.018,.09+min(px,.15),abs(wash));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.87,.84),detail*vBeach.z*foam*lace*.83);
      }`);
  };
  material.customProgramCacheKey=()=>'pantai';
  for(const key of coast.squares.keys()){
    const [x,n]=key.split(',').map(v=>v*SQUARE),bounds=[x,n,x+SQUARE,n+SQUARE];
    const box=new THREE.Box3(new THREE.Vector3(x-60,-6,-n-SQUARE-60),new THREE.Vector3(x+SQUARE+60,2,-n+60));
    viewport.add(world,box,mode=>{
      const made=beachGeometry(coast,key,mode%2===0?kindAt:undefined),mesh=new THREE.Mesh(made?.geo??new THREE.BufferGeometry(),material);
      if(made)mesh.position.set(...made.at);
      mesh.receiveShadow=true;
      mesh.visible=!!made;
      return mesh;
    },{level:view=>view.height>(view.eco?4500:9000)?0:(covers(bounds)?2:1)+2*(changes.get(key)??0)});
  }
}
