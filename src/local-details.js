import * as T from 'three';
import records from './local-details.json' with {type:'json'};
import {G} from './shaders.js';
import {inRing} from './footprints.js';

// Metres east and north, like the source tile. Only index on first close view.
let grid;
const cell=x=>Math.floor(x/2048);
export function localRecords([west,south,east,north]){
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
}

function nearest(roads,x,n,widths){
  let best=Infinity,road;
  for(const [cls,p] of roads){
    if(cls>6)continue;
    for(let j=2;j<p.length;j+=2){
      const a=p[j-2],b=p[j-1],u=p[j]-a,v=p[j+1]-b;
      const t=Math.max(0,Math.min(1,((x-a)*u+(n-b)*v)/(u*u+v*v)));
      const e=a+t*u,m=b+t*v,d=Math.hypot(x-e,n-m);
      if(d<best){best=d;road={d,e,m,w:widths[cls],angle:Math.atan2(v,u)};}
    }
  }
  return road;
}

const cube=new T.BoxGeometry(),finish=new T.MeshLambertMaterial();
// Tile-relative metres avoid precision loss far from the map origin.
finish.onBeforeCompile=s=>{
  s.uniforms.localTime=G.uTime;
  s.vertexShader='varying vec2 plotUV;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    plotUV=(instanceMatrix*vec4(position,1.)).xz;`);
  s.fragmentShader='varying vec2 plotUV; uniform float localTime;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 c=diffuseColor.rgb;
    if(c.g>c.r*1.12&&c.g>c.b*1.3){
      vec2 cell=floor(plotUV*2.8);
      float leaves=fract(sin(dot(cell,vec2(19.37,71.53)))*4312.);
      diffuseColor.rgb*=.94+.14*sin(plotUV.x*1.7+plotUV.y*.55)+.26*(leaves-.5);
    }else if(c.g>c.r*2.&&c.b>c.r*2.&&c.b<c.g*1.2){
      float wave=sin(plotUV.y*1.45+sin(plotUV.x*.5+localTime*.6)+localTime);
      float crest=smoothstep(.91,1.,wave)*smoothstep(.32,.97,sin(plotUV.x*.74-plotUV.y*.3-localTime));
      diffuseColor.rgb=diffuseColor.rgb*(.92+.065*wave)+vec3(.09,.16,.16)*crest;
    }`);
};
const glint=new T.MeshLambertMaterial({transparent:true,opacity:.64,depthWrite:false});
glint.onBeforeCompile=s=>{
  s.uniforms.localTime=G.uTime;
  s.vertexShader='uniform float localTime;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float phase=localTime*1.7+instanceMatrix[3].x*2.4;
    transformed.x*=.66+.32*sin(phase);
    transformed.z+=sin(phase*.7)*1.8;`);
};

// Put highlights inside the shoreline, never across a narrow inlet.
export function waterHighlights(rings){
  const result=[];
  for(const p of rings){
    if(p.length<6)continue;
    let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity;
    for(let i=0;i<p.length;i+=2){
      l=Math.min(l,p[i]);r=Math.max(r,p[i]);
      b=Math.min(b,p[i+1]);t=Math.max(t,p[i+1]);
    }
    if(Math.min(r-l,t-b)<18)continue;
    const x=(l+r)/2,n=(b+t)/2,size=Math.min(24,(r-l)*.28,(t-b)*.28);
    if([0,-1,1].every(i=>[0,-1,1].every(j=>inRing(p,x+i*size,n+j*size))))
      result.push(['water',0,x,n,size]);
    if(result.length===6)break;
  }
  return result;
}

// Two shared batches at most per tile, without per-frame JS updates.
export function detailLayer(tile,rows,widths,{height,blocked=()=>false,roads=true,trees=true,water=true,stops=true,sea=()=>false}={}){
  const group=new T.Group(),solid=[],sparkles=[],{x,y,blocks}=tile;
  group.position.set(x,0,-y);
  const matrix=new T.Matrix4(),scale=new T.Vector3();
  function put(e,n,h,w,t,d,color,angle=0,roll=0,list=solid){
    matrix.makeRotationY(angle);
    if(roll)matrix.multiply(new T.Matrix4().makeRotationZ(roll));
    if(height&&!angle&&!roll&&w>2&&d>1.7&&t<1.3){
      const slope=(height(e+w/2,-n)-height(e-w/2,-n))/w;
      const cross=(height(e,-n+d/2)-height(e,-n-d/2))/d;
      matrix.elements[1]=slope;
      matrix.elements[9]=cross;
    }
    matrix.scale(scale.set(w,t,d)).setPosition(e-x,h+(height?.(e,-n)??0),y-n);
    list.push([matrix.clone(),color]);
  }
  function clear(e,n,r){
    if(blocked(e,-n,2))return false;
    for(let j=0;j<blocks.length;j+=6){
      const dx=x+blocks[j]/2-e,dy=y+blocks[j+1]/2-n;
      if(Math.abs(dx)+Math.abs(dy)<2*r+Math.max(blocks[j+2],blocks[j+3])/2&&
        Math.hypot(dx,dy)<r+Math.hypot(blocks[j+2],blocks[j+3])/8)return false;
    }
    return true;
  }
  function sheen(e,n,h,r){
    for(let i=-3;i<=3;i++)put(e+Math.sin(i*8)*r*.4,n+i*r*.19,h,r*.52,.025,.16,0xd2fff5,.13,0,sparkles);
  }
  for(const [kind,id,e,n,r,end] of rows){
    if(solid.length>560||blocked(e,-n,2))continue;
    if(kind==='zebra'||kind==='stop'){
      if(!roads||kind==='stop'&&!stops)continue;
      const road=nearest(tile.roads,e,n,widths);
      if(!road||road.d>road.w/2+6)continue;
      const {angle,w}=road;
      if(kind==='zebra'){
        if(road.d>w/2||w>17)continue;
        for(let i=-w/2+.45;i<w/2;i+=.77)
          put(road.e-Math.sin(angle)*i,road.m+Math.cos(angle)*i,height ? .33 : w>=6 ? 1.15 : .96,3,.034,.39,0xf7f3df,angle);
      }else if(road.d>w/2&&clear(e,n,.5)){
        put(e,n,1.88,.11,3,.11,0x485557);
        put(e,n,3.17,.84,.94,.13,0x186499,angle);
        put(e,n,3.19,.62,.48,.15,0xfaf9eb,angle);
        put(e,n,3.26,.5,.24,.17,0x184166,angle);
      }
      continue;
    }
    if(kind==='water'){
      if(water)sheen(e,n,height ? .09 : .74,r);
      continue;
    }
    if(kind==='pier'){
      const len=Math.hypot(r-e,end-n),a=Math.atan2(end-n,r-e);
      if(!clear((e+r)/2,(n+end)/2,1))continue;
      put((e+r)/2,(n+end)/2,1.28,len,.38,2.4,0xb68b60,a);
      for(let i=1;i<len;i+=1.2)
        put(e+i*Math.cos(a),n+i*Math.sin(a),1.48,.062,.024,2.36,0x79583f,a);
      for(let i=0;i<=len;i+=3.6)for(const s of [-1,1])
        put(e+i*Math.cos(a)-s*Math.sin(a),n+i*Math.sin(a)+s*Math.cos(a),.98,.26,2,.26,0x624735,a);
      continue;
    }
    if(kind==='mooring'){
      const wet=(a,b)=>tile.water.some(p=>inRing(p,a,b))||sea(a,b);
      // A mooring node may be on the quay. Search only within a short line.
      for(const [u,v] of [[0,0],[5,0],[-5,0],[0,5],[0,-5],[8,0],[-8,0],[0,8],[0,-8]]){
        const a=e+u,b=n+v;
        if(!wet(a,b)||!clear(a,b,3)||![-3,0,3].every(i=>[-2,2].every(j=>wet(a+i,b+j))))continue;
        const base=!height&&tile.water.some(p=>inRing(p,a,b)) ? .6 : 0;
        put(a,b,base+.23,4.9,.65,1.48,0x236b86);
        put(a,b,base+.58,4.6,.12,1.42,0xf2dcc0);
        for(const s of [-1,1]){
          put(a,b+s*1.6,base+.14,3.6,.18,.18,0xd79d48);
          put(a+s,b,base+.42,.14,.12,3.25,0x9f7846);
          put(a+s*.74,b,base+1.07,.09,.92,.09,0x634127);
        }
        put(a,b,base+1.57,1.9,.15,1.34,0xca5235);
        if(water)sheen(a,b,base+.1,5);
        break;
      }
      continue;
    }
    if(!Array.isArray(end))continue;
    // Limit obstacle checks to this plot, then trim individual rows around them.
    const nearby=[],lots=[];
    for(let j=0;j<blocks.length;j+=6){
      const a=x+blocks[j]/2,b=y+blocks[j+1]/2,radius=Math.hypot(blocks[j+2],blocks[j+3])/8;
      if(Math.hypot(a-e,b-n)<126+radius)lots.push([a,b,radius]);
    }
    for(const [cls,p] of tile.roads){
      if(cls>6)continue;
      for(let j=2;j<p.length;j+=2){
        if(Math.min(p[j-2],p[j])>e+100||Math.max(p[j-2],p[j])<e-100||
          Math.min(p[j-1],p[j+1])>n+100||Math.max(p[j-1],p[j+1])<n-100)continue;
        nearby.push([cls,[p[j-2],p[j-1],p[j],p[j+1]]]);
      }
    }
    function free(a,b,radius){
      if(blocked(a,-b,2)||lots.some(([u,v,d])=>(a-u)**2+(b-v)**2<(radius+d)**2))return false;
      const road=nearest(nearby,a,b,widths);
      return !road||road.d>road.w/2+radius;
    }
    const pond=kind==='pond',tea=kind==='tea',rice=kind==='rice';
    if(!pond&&!tea&&!rice&&!trees)continue;
    const spacing=pond?6:tea?3.6:rice?4:kind==='mangrove'?18:20;
    let used=0;
    for(let v=-81+spacing/2;v<81&&used<520;v+=spacing){
      const hits=[];
      for(let i=0,j=end.length-2;i<end.length;j=i,i+=2){
        if((end[i+1]>v)!==(end[j+1]>v))
          hits.push(end[i]+(end[j]-end[i])*(v-end[i+1])/(end[j+1]-end[i+1]));
      }
      hits.sort((a,b)=>a-b);
      for(let k=1;k<hits.length;k+=2){
        const left=hits[k-1],right=hits[k],span=right-left;
        if(span<2)continue;
        const count=Math.ceil(span/(pond?10:tea||rice?15:spacing)),step=span/count;
        for(let j=0;j<count&&used<520;j++){
          const u=left+(j+.5)*step,a=e+u,b=n+v;
          if(!free(a,b,Math.max(step/2,2)))continue;
          if(pond||tea||rice){
            const bank=pond&&(j===0||j===count-1||!inRing(end,u,v+spacing)||!inRing(end,u,v-spacing));
            const tint=Math.sin(v*.24+id+u*.025)>0;
            const color=pond?(bank?0x899763:0x498b89):
              tea?(tint?0x3e7335:0x447f38):(tint?0xa3bf48:0xb8c95b);
            put(a,b,pond ? .39 : tea ? .75 : .52,step,pond ? .36 : tea ? 1.16 : .69,
              spacing*(pond ? 1 : tea ? .76 : .88),color);
            used++;
          }else{
            if(span<6)continue;
            const mangrove=kind==='mangrove',coconut=kind==='coconut';
            const h=(mangrove?3.8:coconut?10:7)+1.4*Math.sin(id+u+v);
            put(a,b,h/2,.52,h,.52,0x866246);
            for(let s=0;s<6;s++){
              const t=s*Math.PI/3+u+v;
              if(mangrove){
                put(a+.73*Math.cos(t),b+.73*Math.sin(t),1,.23,2.4,.23,0x765738,t,.63);
                put(a+1.55*Math.cos(t),b+1.55*Math.sin(t),h,3.45,2.7,3.1,s%2?0x347346:0x458253,t);
              }else{
                put(a+1.67*Math.cos(t),b+1.67*Math.sin(t),h,4,.29,coconut ? .89 : 1.4,s%2?0x638d37:0x437737,t,-.31);
                put(a+3.74*Math.cos(t),b+3.74*Math.sin(t),h-1.14,1.15,.21,.59,0x759442,t,-.93);
              }
            }
            used+=13;
          }
        }
      }
    }
    if(pond&&water&&used&&free(e,n,6))sheen(e,n,.66,r*.59);
  }
  for(const list of [solid,sparkles])if(list.length){
    const mesh=new T.InstancedMesh(cube,list===solid?finish:glint,list.length);
    mesh.userData.sharedDetail=true;
    mesh.receiveShadow=true;
    const color=new T.Color();
    list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,color.setHex(c));});
    group.add(mesh);
  }
  return group;
}
