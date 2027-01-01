import * as THREE from 'three';
import { commitInstances } from '../viewport.js';
import { chance, codeAt, looks } from '../houses.js';

// One roof and one body for every form of house, drawn as instances. The plan is
// one unit wide along X, the ridge, and one deep. A roof counts its height in
// units of the depth, so a deeper house gets a higher roof. A body is one unit
// high from the ground to the eaves.
function kit() {
  const pos=[],colors=[];
  const face=(shade,...p)=>{
    const c=Array.isArray(shade)?shade:[shade,shade,shade];
    for(let i=2;i<p.length;i++)for(const v of [p[0],p[i-1],p[i]]){pos.push(...v);colors.push(...c);}
  };
  const box=(shade,x,y,z,w,h,d)=>{
    const [a,b,e,f,g,i]=[x-w/2,x+w/2,y,y+h,z-d/2,z+d/2];
    face(shade,[a,e,i],[b,e,i],[b,f,i],[a,f,i]);face(shade,[b,e,g],[a,e,g],[a,f,g],[b,f,g]);
    face(shade,[b,e,i],[b,e,g],[b,f,g],[b,f,i]);face(shade,[a,e,g],[a,e,i],[a,f,i],[a,f,g]);
    face(shade,[a,f,i],[b,f,i],[b,f,g],[a,f,g]);
  };
  // Frames [height, half length, half depth] one above the other: hipped roofs.
  const tiers=rows=>{
    for(let i=1;i<rows.length;i++){
      const [y,a,b]=rows[i-1],[t,c,d]=rows[i],at=(h,x,z,s,u)=>[s*x,h,u*z];
      for(const s of [1,-1])face(1,[-s*a,y,s*b],[s*a,y,s*b],[s*c,t,s*d],[-s*c,t,s*d]);
      for(const s of [1,-1])face(.94,at(y,a,b,s,s),at(y,a,b,s,-s),at(t,c,d,s,-s),at(t,c,d,s,s));
    }
  };
  // A roof with open ends: [z, height] across, and how far it reaches along X.
  const sheets=(line,half,gable=.5)=>{
    for(let i=1;i<line.length;i++){
      const [z,y]=line[i-1],[u,t]=line[i];
      face(1,[half,y,z],[-half,y,z],[-half,t,u],[half,t,u]);
    }
    if(gable)for(const s of [1,-1])for(let i=2;i<line.length;i++)
      face(gable,...[line[0],line[i-1],line[i]].map(([z,y])=>[s*half*.93,y,z]));
  };
  const finish=()=>{
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geo.computeVertexNormals();
    return geo;
  };
  return {face,box,tiers,sheets,finish};
}

const dark=[.16,.13,.10],glass=[.10,.14,.16],post=[.34,.22,.13],stone=[.55,.52,.48];
// Walls with a door and windows at the front. `from` is the floor above ground.
function room(k,{from=0,w=.94,d=.92,at=0,door=dark,frame=.72}={}) {
  const front=at+d/2+.004,top=1.02;
  k.box(1,0,from,at,w,top-from,d);
  k.box(door,0,from+.02,front,.13,.72*(1-from),.012);
  for(const x of [-.3,.3]){
    k.box(frame,x,from+.3,front,.15,.42*(1-from),.01);
    k.box(glass,x,from+.33,front+.004,.12,.36*(1-from),.01);
  }
  for(const s of [-1,1])k.box(glass,s*(w/2+.002),from+.33,at,.008,.36*(1-from),.16);
}
const posts=(k,z,list,color=post,from=0,thick=.022)=>{for(const x of list)k.box(color,x,from,z,thick,1.02-from,thick);};
const stilts=(k,floor,d=.42)=>{for(const x of [-.44,0,.44])for(const z of [-d,0,d])k.box(stone,x,0,z,.05,floor,.05);};

// Raised timber floor, shaded front gallery and stepped access.
function raised(k,floor=.32){
  stilts(k,floor,.38);
  room(k,{from:floor,d:.68,at:-.09});
  k.box(post,0,floor-.05,0,.98,.06,.94);
  posts(k,.43,[-.44,-.19,.19,.44],post,floor);
  for(const s of [-1,1])k.box(.65,s*.295,floor+.12,.44,.31,.055,.025);
  for(let i=0;i<3;i++)k.box(post,0,0,.55-i*.05,.17,floor*(i+1)/3,.055);
}
// Sections along the ridge. Each station carries its own eave and ridge height.
function saddle(k,sections){
  for(const s of [-1,1]){
    for(let i=1;i<sections.length;i++){
      const [a,b,c]=sections[i-1],[x,y,h]=sections[i];
      k.face(1,[a,b,s*.54],[x,y,s*.54],[x,h,0],[a,c,0]);
      k.face(.48,[a,b,s*.54],[x,y,s*.54],[x,y-.04,s*.54],[a,b-.04,s*.54]);
    }
    const [x,y,h]=sections.at(-1);
    k.face(.64,[s*x,y,-.54],[s*x,y,.54],[s*x,h,0]);
    k.face([.8,.43,.13],[s*(x+.002),y+.08,-.27],[s*(x+.002),y+.08,.27],[s*(x+.002),h-.12,0]);
  }
}
function roundHouse(wall,profile){
  const at=(i,y,r)=>[Math.sin(i*Math.PI/6)*r,y,Math.cos(i*Math.PI/6)*r];
  return {wall,roof(k){
    for(let j=1;j<profile.length;j++)for(let i=0;i<12;i++){
      const a=profile[j-1],b=profile[j];
      k.face(i%2?.94:1,at(i,...a),at(i+1,...a),at(i+1,...b),at(i,...b));
    }
    k.box(post,0,profile.at(-1)[0],0,.04,.05,.04);
  },body(k){
    for(let i=0;i<12;i++)k.face(i%2?.85:1,at(i,0,.42),at(i+1,0,.42),at(i+1,1,.42),at(i,1,.42));
    k.box(dark,0,0,.42,.14,.62,.02);
  }};
}
// Carved fascia on the outer gallery. Keep it inside the mapped eaves.
function fascia(k,floor,panels,tint){
  raised(k,floor);
  for(const s of [-1,1]){
    k.box(post,s*.267,floor+.22,.451,.36,.025,.025);
    for(let i=0;i<panels;i++){
      const u=s*(.092+(i+.5)*.35/panels),w=.135/panels,v=floor+.13;
      k.face(tint,[u-w,v,.466],[u,v+.08,.466],[u+w,v,.466],[u,v-.08,.466]);
    }
  }
}
const shapes={
  krong:{wall:3.4,body:k=>fascia(k,.42,9,[1,.76,.23]),roof(k){
    k.sheets([[.57,-.1],[0,.49],[-.57,-.1]],.55,.65);
    for(const s of [-1,1])k.face([.98,.64,.18],[s*.52,.06,-.34],[s*.52,.06,.34],[s*.52,.42,0]);
  }},
  bolon:{wall:3.2,body:k=>raised(k,.36),roof:k=>saddle(k,[[-.55,.04,.85],[-.32,0,.63],[.32,0,.63],[.55,.04,.85]])},
  omo:{wall:3.4,body(k){
    fascia(k,.42,5,[.85,.56,.18]);
    for(const s of [-1,1])for(const x of [-.23,.23])
      k.face(post,[x-.18*s,0,.45],[x-.13*s,0,.45],[x+.18*s,.4,.45],[x+.13*s,.4,.45]);
  },roof:k=>k.tiers([[-.08,.54,.56],[.23,.44,.32],[.72,.31,0]])},
  lamban:{wall:3.2,body:k=>raised(k,.35),roof(k){
    k.tiers([[-.04,.55,.56],[.36,.33,0]]);
    k.box(post,0,.36,0,.74,.025,.032);
  }},
  alor:{wall:2.7,body:k=>raised(k,.24),roof:k=>k.tiers([[-.12,.54,.55],[.65,.1,.09],[.78,.04,0]])},
  gadang:{wall:3.3,body:k=>fascia(k,.28,12,[1,.77,.16]),roof(k){
    saddle(k,[[-.57,.08,.91],[-.45,.01,.56],[-.33,0,.44],[-.2,0,.71],[0,0,.42],[.2,0,.71],[.33,0,.44],[.45,.01,.56],[.57,.08,.91]]);
  }},
  tongkonan:{wall:3.3,body(k){
    fascia(k,.4,7,[1,.55,.14]);
    for(const s of [-1,1]){
      k.box(post,s*.55,0,0,.026,1.52,.055);
      for(let i=-2;i<=2;i++)k.box(i%2?dark:[1,.55,.14],s*.478,.5,i*.11-.08,.012,.43,.06);
    }
  },roof(k){
    saddle(k,[[-.58,.43,.84],[-.44,.13,.5],[-.25,.02,.32],[0,0,.29],[.25,.02,.32],[.44,.13,.5],[.58,.43,.84]]);
    for(const s of [-1,1]){
      k.face(.72,[s*.47,0,-.43],[s*.47,0,.43],[s*.47,.25,.43],[s*.47,.55,0],[s*.47,.25,-.43]);
      k.box(post,s*.55,0,0,.026,.69,.055);
      for(const side of [-1,1])k.face(.7,[s*.47,0,side*.43],[0,0,side*.43],[s*.25,.06,side*.43],[s*.47,.24,side*.43]);
    }
  }},
  melayu:{wall:3.1,body:raised,roof(k){
    k.sheets([[.57,-.06],[0,.43],[-.57,-.06]],.55);
    for(const s of [-1,1])k.box(.75,s*.51,.4,0,.025,.12,.025);
  }},
  limas:{wall:3.1,body:raised,roof:k=>k.tiers([[0,.55,.57],[.12,.4,.39],[.56,.22,0]])},
  betang:{wall:3.4,body(k){
    fascia(k,.41,16,[.97,.71,.4]);
    for(let i=-4;i<=4;i++){
      k.box(post,i*.103,0,-.37,.017,.41,.04);
      if(i)k.face(glass,[i*.103-.03,.6,-.434],[i*.103+.03,.6,-.434],[i*.103+.03,.87,-.434],[i*.103-.03,.87,-.434]);
    }
    for(const x of [-.38,-.19,.19,.38])k.box(post,x,0,.37,.026,.4,.05);
  },roof:k=>k.sheets([[.56,-.05],[0,.45],[-.56,-.05]],.53)},
  banjar:{wall:3.1,body:raised,roof:k=>k.sheets([[.56,-.06],[.22,.1],[0,.81],[-.22,.1],[-.56,-.06]],.53)},
  bugis:{wall:3.4,body:k=>raised(k,.44),roof(k){
    k.sheets([[.56,-.06],[0,.46],[-.56,-.06]],.54);
    for(const s of [-1,1])for(let j=1;j<=3;j++)k.box(post,s*.51,j*.1,0,.025,.02,.94-j*.2);
  }},
  minahasa:{wall:3.4,body:raised,roof:k=>k.tiers([[0,.56,.56],[.41,.3,0]])},
  bale:{wall:2.6,body(k){
    k.box([.8,.43,.28],0,0,0,1,.17,1);
    k.box(.8,0,.17,-.34,.87,.84,.13);
    for(const z of [-.32,.36])posts(k,z,[-.4,0,.4],post,.17,.04);
  },roof:k=>k.tiers([[-.08,.56,.56],[.14,.34,.32],[.51,.09,0]])},
  sasak:{wall:2.4,body(k){room(k,{d:.75});k.box(stone,0,0,0,1,.14,.94);},
    roof:k=>k.tiers([[-.15,.55,.56],[.04,.46,.32],[.55,.28,0]])},
  sumba:{wall:2.8,body:k=>raised(k,.26),roof(k){
    k.tiers([[-.05,.54,.56],[.16,.26,.27],[.88,.12,.1],[.99,.08,0]]);
    k.box(.6,0,.98,0,.23,.025,.03);
  }},
  honai:roundHouse(2.1,[[-.1,.5],[.08,.46],[.27,.32],[.36,.16],[.39,.02]]),
  ume:roundHouse(2.15,[[-.15,.5],[.13,.4],[.36,.19],[.47,.02]]),
  mbaru:roundHouse(2.15,[[-.1,.51],[.28,.34],[.66,.18],[.97,.02]]),
  maluku:{wall:2.8,body(k){room(k,{d:.72,at:-.1});posts(k,.42,[-.43,.43]);},
    roof:k=>k.tiers([[0,.54,.55],[.48,.21,0]])},
  arfak:{wall:3.2,body(k){
    raised(k,.36);
    for(let i=-5;i<=5;i++)for(const z of [-.44,.44])k.box(post,i*.084,0,z,.018,.36,.02);
  },roof:k=>k.sheets([[.56,-.05],[0,.46],[-.56,-.05]],.56)},
  pesisir:{wall:3.3,body:k=>raised(k,.43),roof:k=>k.sheets([[.56,-.06],[0,.36],[-.56,-.06]],.55)},
  // Central and East Java: a steep middle on the four tall posts of the hall.
  joglo:{wall:2.7,roof(k){k.tiers([[-.05,.62,.66],[.1,.4,.42],[.19,.24,.27],[.66,.13,0]]);k.box(.8,0,.65,0,.28,.035,.04);},
    body(k){room(k,{d:.6,at:-.17});k.box(.7,0,0,.02,1.06,.09,1.02);posts(k,.44,[-.46,-.17,.17,.46]);posts(k,.44,[-.46,.46]);}},
  limasan:{wall:2.7,roof(k){k.tiers([[-.05,.6,.64],[.09,.48,.44],[.42,.27,0]]);k.box(.8,0,.41,0,.56,.03,.035);},
    body(k){room(k,{d:.72,at:-.1});k.box(.75,0,0,.02,1.02,.08,1);posts(k,.44,[-.45,-.15,.15,.45]);}},
  kampung:{wall:2.7,roof(k){k.sheets([[.66,-.06],[.3,.14],[0,.42],[-.3,.14],[-.62,-.04]],.56);k.box(.8,0,.41,0,1.12,.03,.035);},
    body(k){room(k,{d:.78,at:-.07});posts(k,.44,[-.45,-.15,.15,.45]);}},
  // Priangan: wings on both sides of the ridge that flatten out, like a bird
  // that beats its wings, and crossed laths at the ends of the ridge.
  julang:{wall:2.9,roof(k){
    k.sheets([[.8,.02],[.36,.13],[0,.5],[-.36,.13],[-.8,.02]],.55);
    for(const s of [-1,1])for(const u of [-1,1])k.face([.3,.24,.17],[s*.56,.44,-u*.05],[s*.56,.44,-u*.02],[s*.56,.62,u*.1],[s*.56,.62,u*.07]);},
    body(k){stilts(k,.2);room(k,{from:.2,d:.8});k.box(post,0,.18,.5,.7,.03,.22);posts(k,.6,[-.44,.44],post,0);k.box(stone,.1,0,.68,.16,.1,.1);}},
  panggung:{wall:3,roof(k){k.sheets([[.62,-.05],[0,.4],[-.62,-.05]],.57);},
    body(k){stilts(k,.22);room(k,{from:.22,d:.84});k.box(post,0,.2,.49,.5,.03,.18);k.box(stone,.1,0,.62,.16,.12,.12);}},
  // Kanekes: thatch that comes down low on one side, floors on river stones.
  baduy:{wall:2.7,roof(k){k.sheets([[.86,-.2],[.4,.16],[-.06,.6],[-.62,-.08]],.55,.62);k.sheets([[.88,-.24],[.42,.1]],.57,0);},
    body(k){stilts(k,.24);k.box(1,0,.24,-.06,.92,.78,.8);k.box(dark,-.16,.26,.345,.12,.62,.012);for(const x of [-.4,-.02,.18,.4])k.box(.6,x,.24,.345,.014,.78,.012);
      k.box(post,0,.22,.5,.92,.03,.3);posts(k,.62,[-.42,0,.42],post,0);}},
  // Madura: hipped with a veranda, the ridge ends turned up as on a temple.
  bangsal:{wall:2.8,roof(k){k.tiers([[-.07,.6,.7],[.1,.46,.4],[.4,.3,0]]);
    k.box([1.1,1,.9],0,.39,0,.6,.03,.035);
    for(const s of [-1,1]){k.face([1.2,1.15,1.05],[s*.24,.4,0],[s*.33,.4,0],[s*.38,.56,0],[s*.31,.45,0]);k.box([1.1,1,.9],s*.3,.4,0,.03,.06,.05);}},
    body(k){room(k,{d:.68,at:-.12,door:[.06,.33,.30],frame:[.10,.42,.38]});k.box([.8,.42,.3],0,0,.04,1.02,.1,1.02);posts(k,.46,[-.46,-.2,.2,.46],[.08,.42,.38],0,.03);}},
  // Tengger: steep against the rain of the mountain, with a gabled porch.
  tengger:{wall:2.9,roof(k){k.sheets([[.58,-.05],[0,.52],[-.58,-.05]],.54,.8);
    // The porch gable looks to the front.
    for(const s of [-1,1])k.face(.92,[-.25+s*.2,-.02,.72],[-.25,.3,.72],[-.25,.3,.18],[-.25+s*.2,-.02,.46]);
    k.face(.8,[-.43,-.02,.69],[-.07,-.02,.69],[-.25,.27,.69]);k.box([.4,.36,.34],.3,.3,-.12,.05,.32,.07);},
    body(k){room(k,{d:.94});k.box(.9,-.25,0,.56,.34,1,.2);k.box(dark,-.25,.02,.664,.13,.74,.01);k.box(.62,0,0,0,.98,.12,.98);}},
  // Kemiren: a steep gable of four planes that break towards low eaves.
  osing:{wall:2.6,roof(k){k.sheets([[.7,-.08],[.33,.08],[0,.56],[-.33,.08],[-.7,-.08]],.55,.5);k.box(.85,0,.55,0,1.1,.03,.04);},
    body(k){room(k,{d:.72,at:-.12});posts(k,.46,[-.46,-.16,.16,.46]);for(const x of [-.31,.31])k.box([.55,.32,.18],x,.06,.46,.28,.3,.012);}},
  // Small ones beside a house: the prayer house and kitchen of a Madurese
  // yard, and the rice barn of the Baduy and of Priangan.
  langgar:{wall:2.5,roof(k){k.tiers([[-.06,.66,.66],[.12,.42,.42],[.5,.12,0]]);},
    body(k){stilts(k,.2);k.box(1,0,.2,-.08,.9,.82,.74);k.box([.5,.34,.2],0,.18,0,1,.04,1);k.box([.06,.33,.30],0,.24,.3,.24,.6,.012);posts(k,.46,[-.46,.46],[.08,.42,.38]);}},
  dapur:{wall:2.2,roof(k){k.sheets([[.6,-.05],[0,.34],[-.6,-.05]],.56,.4);},body(k){k.box([.62,.5,.34],0,0,0,.9,1.02,.86);k.box(dark,-.2,.02,.436,.2,.76,.012);}},
  leuit:{wall:2.4,roof(k){k.sheets([[.8,-.12],[0,.8],[-.8,-.12]],.68,.62);},
    body(k){stilts(k,.4);k.face(1,[-.4,.4,.3],[.4,.4,.3],[.48,1.02,.42],[-.48,1.02,.42]);k.face(1,[.4,.4,-.3],[-.4,.4,-.3],[-.48,1.02,-.42],[.48,1.02,-.42]);
      for(const s of [-1,1])k.face(.9,[s*.4,.4,-.3],[s*.4,.4,.3],[s*.48,1.02,.42],[s*.48,1.02,-.42]);}}
};
export const forms=Object.keys(shapes);
const made=new Map();
export function houseParts(form) {
  if(!made.has(form)){
    const roof=kit(),body=kit();
    shapes[form].roof(roof);shapes[form].body(body);
    made.set(form,{roof:roof.finish(),body:body.finish(),wall:shapes[form].wall});
  }
  return made.get(form);
}

// Rows of tiles on the roof that fade before they are finer than a pixel.
const roofing=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),walling=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
roofing.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 vTile;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  vTile=vec2(position.x*length(instanceMatrix[0].xyz),position.y*length(instanceMatrix[1].xyz));`);
  shader.fragmentShader='varying vec2 vTile;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float tileStep=fwidth(vTile.y)*4.5,tileSpot=fract(sin(dot(floor(vTile*vec2(1.1,4.5)),vec2(12.99,78.23)))*43758.5);
  diffuseColor.rgb*=mix(1.,(.84+.3*tileSpot)*mix(.72,1.08,smoothstep(0.,.45,fract(vTile.y*4.5))),1.-smoothstep(.25,.8,tileStep));`);
};

const matrix=new THREE.Matrix4(),size=new THREE.Vector3(),color=new THREE.Color();
// Two meshes for every form in `rows`: [form, x, north, angle, w, d, roof, wall]
// with colours as [r, g, b]. The group stands at the middle of its tile.
export function houseLayer(x,y,rows,ground=null) {
  const group=new THREE.Group(),byForm=new Map();
  for(const row of rows){
    if(!byForm.has(row[0]))byForm.set(row[0],[]);
    byForm.get(row[0]).push(row);
  }
  for(const [form,list] of byForm){
    const {roof,body}=houseParts(form),parts=[[body,walling],[roof,roofing]].map(([geo,material])=>{
      const mesh=new THREE.InstancedMesh(geo,material,list.length);
      mesh.userData.sharedHouse=true;
      mesh.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(list.length*3),3);
      mesh.receiveShadow=true;
      group.add(mesh);
      return mesh;
    });
    if(list[0][8])parts[0].userData.houseInfo=parts[1].userData.houseInfo=[];
    parts[0].userData.with={form,list,roof:parts[1]};
  }
  group.position.set(x,0,-y);
  group.userData.update=view=>{
    for(const mesh of group.children){
      const {form,list,roof}=mesh.userData.with??{};
      if(!list)continue;
      const {wall}=houseParts(form);
      mesh.castShadow=roof.castShadow=view.height<1300;
      let count=0;
      for(const [,e,n,a,w,d,top,side,info] of list){
        if(!view.visible(e,3,-n,Math.max(w,d)*.8+4))continue;
        const base=ground?ground(e,-n):0;
        if(info)mesh.userData.houseInfo[count]=info;
        matrix.makeRotationY(a).scale(size.set(w,wall,d)).setPosition(e-x,base,y-n);
        mesh.setMatrixAt(count,matrix);mesh.setColorAt(count,color.setHex(side));
        matrix.makeRotationY(a).scale(size.set(w,d,d)).setPosition(e-x,base+wall,y-n);
        roof.setMatrixAt(count,matrix);roof.instanceColor.set(top,count++*3);
      }
      mesh.count=roof.count=count;
      commitInstances(mesh);commitInstances(roof);
    }
  };
  return group;
}

// Packed footprints include the eaves. Fit the full roof and steps inside.
const mappedFinish={
  krong:[0x794933,0xad6440,1.1,1.16],omo:[0x655037,0x8f603c,1.08,1.16],
  gadang:[0x614338,0x9f4730,1.15,1.16],betang:[0x794933,0x946342,1.06,1.16],
  tongkonan:[0x846847,0xb26136,1.17,1.16]
};
// The rows for houseLayer. The front is the long side that faces the street.
export function houseRows(tile,picked,name,front=()=>true) {
  const {blocks}=tile;
  return picked.map(([j,form,way])=>{
    const x=tile.x+blocks[j]/2,n=tile.y+blocks[j+1]/2;
    let w=blocks[j+2]/4,d=blocks[j+3]/4,a=blocks[j+4]/1000;
    if(d>w){[w,d]=[d,w];a+=Math.PI/2;}
    a%=2*Math.PI;
    // The homes of a Madurese yard look south, as the yard lies there.
    if(name==='madura'?Math.cos(a)<0:!front(x,n,a))a+=Math.PI;
    if(!name){
      const [roof,wall,width,depth]=mappedFinish[form];
      const parts=houseParts(form);
      if(!parts.roof.boundingBox)parts.roof.computeBoundingBox();
      const h=parts.wall+parts.roof.boundingBox.max.y*d/depth;
      return [form,x,n,a,w/width,d/depth,new THREE.Color(roof).toArray(),wall,{way,x,n,a,w,d,h,form}];
    }
    const {roofs,walls}=looks[name],code=codeAt(blocks[j+4]);
    return [form,x,n,a,w,d,roofs[code<0?5:code],walls[Math.floor(chance(x,n,3)*walls.length)]];
  });
}
