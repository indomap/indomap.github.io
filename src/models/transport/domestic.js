import { layouts } from '../national-airfields.js';
import { ll, LON0, LAT0, KX, KY } from '../../jakpus.js';
import regional from './regional.json' with { type: 'json' };
import routes from './domestic.json' with { type: 'json' };

const distance=([x,z],[u,v])=>Math.hypot(x-u,z-v);
const pairs=p=>Array.from({length:p.length/2},(_,i)=>p.slice(i*2,i*2+2));
function apron([,polygon]){
  const points=pairs(polygon);
  let area=0,x=0,z=0;
  for(const [i,[a,b]] of points.entries()){
    const [c,d]=points[(i+1)%points.length],cross=a*d-b*c;
    area+=cross;x+=(a+c)*cross;z+=(b+d)*cross;
  }
  return {size:Math.abs(area),center:[x/(3*area),z/(3*area)]};
}

// Route along connected OSM taxiway nodes. Penalise gaps at either end
// more than backtracking on the runway where there is no parallel taxiway.
function taxiways(paths,gate,project,runway){
  const nodes=new Map();
  function node(p){
    const key=p.join(',');
    if(!nodes.has(key))nodes.set(key,{p,edges:[],cost:Infinity});
    return nodes.get(key);
  }
  for(const [line,,bridge] of paths){
    if(bridge)continue;
    let previous;
    for(const p of pairs(line)){
      const current=node(p);
      if(previous){previous.edges.push(current);current.edges.push(previous);}
      previous=current;
    }
  }
  // Separately mapped ways sometimes stop a few metres apart.
  const ends=[...nodes.values()].filter(n=>n.edges.length===1);
  for(const n of ends){
    for(const m of nodes.values()){
      if(n===m||n.edges.includes(m)||distance(n.p,m.p)>12)continue;
      n.edges.push(m);m.edges.push(n);
    }
  }
  const queue=[];
  for(const n of nodes.values()){
    const gap=distance(n.p,gate);
    if(gap<40)continue;
    n.cost=gap*10;n.queued=true;
    queue.push(n);
  }
  for(let i=0;i<queue.length;i++){
    const n=queue[i];
    n.queued=false;
    for(const m of n.edges){
      const cost=n.cost+distance(n.p,m.p);
      if(cost>=m.cost)continue;
      if(!m.queued){queue.push(m);m.queued=true;}
      m.cost=cost;m.next=n;
    }
  }
  return target=>{
    let best,score=Infinity;
    for(const n of nodes.values()){
      const u=project(n.p),gap=distance(n.p,runway(u));
      const total=n.cost+gap*35+Math.abs(target-u)*2;
      if(total<score){score=total;best=n;}
    }
    if(!best)return [runway(project(gate)),gate];
    const path=[runway(project(best.p))];
    for(let n=best;n;n=n.next)path.push(n.p);
    return path;
  };
}

function mappedField({id,code,name,x,z,strips,areas,paths}){
  const [gate]=areas.filter(([kind])=>kind==='apron').map(apron).filter(g=>g.size>0).sort((a,b)=>b.size-a.size);
  const [[a,b]]=strips.map(([line])=>pairs(line)).sort(([a,b],[c,d])=>distance(c,d)-distance(a,b));
  const length=distance(a,b);
  // For strips without a mapped apron, park off the shoulder near one end.
  const center=gate?.center??[a[0]+(b[0]-a[0])*.2-(b[1]-a[1])*38/length,
    a[1]+(b[1]-a[1])*.2+(b[0]-a[0])*38/length];
  const [start,end]=distance(a,center)>distance(b,center)?[a,b]:[b,a];
  const dx=(end[0]-start[0])/length,dz=(end[1]-start[1])/length;
  const runway=u=>[start[0]+dx*u,start[1]+dz*u];
  const project=([u,v])=>Math.max(0,Math.min(length,(u-start[0])*dx+(v-start[1])*dz));
  // The Kualanamu apron and parallel taxiway are separate components.
  const lanes=code==='KNO'?[...paths,[[1188.9,-403.9,966.9,-546]]]:paths;
  const taxi=taxiways(lanes,center,project,runway);
  const startRoll=Math.min(155,length*.12);
  const inbound=taxi(length*.9),outbound=taxi(startRoll*.55);
  const exit=Math.max(Math.min(1550,length*.82),project(inbound[0]));
  if(outbound.at(-1)===center)outbound.pop();
  const push=outbound.at(-1);
  const gap=distance(push,center)||1;
  const stop=center.map((v,i)=>v+(push[i]-v)*Math.min(.8,55/gap));
  // Swing the tail sideways so the nose can lead onto the taxiway.
  const tail=[stop[0]+(push[1]-center[1])*22/gap,stop[1]-(push[0]-center[0])*22/gap];
  const path=points=>points.flatMap(([u,v])=>[x+u,z+v]);
  // Spread the busiest boards over separate parking spots on the apron.
  const count=code==='DJJ'?4:['UPG','DEX'].includes(code)?3:1;
  const stands=Array.from({length:count},(_,i)=>{
    const offset=(i-(count-1)/2)*38;
    const spot=[center[0]+dx*offset,center[1]+dz*offset];
    return {
      in:path([runway(exit),...inbound,spot]),
      push:path([spot,stop,tail]),
      out:path([tail,stop,...outbound.slice().reverse(),runway(startRoll*.55),runway(startRoll)])
    };
  });
  return {id,iata:code,name,x:x+(a[0]+b[0])/2,z:z+(a[1]+b[1])/2,
    angle:Math.atan2(-dz,dx),length,land:-1,leave:-1,stands};
}

// Match the local frame and taxiway intersections in regions/bali/transport.js.
function bali(){
  const [x,n]=ll(115.1658,-8.7441),angle=.04,c=Math.cos(angle),s=Math.sin(angle);
  const path=(...points)=>points.flatMap(([u,v])=>[x+c*u+s*v,-n-s*u+c*v]);
  const [east,south]=path([130,485]);
  return {id:'ngurahRai',iata:'DPS',name:'I Gusti Ngurah Rai',x:east,z:south,angle,length:2980,land:-1,leave:-1,
    stands:[-310,180].map(u=>({
      in:path([780,485],[780,305],[u,305],[u,125]),
      push:path([u,125],[u,285],[u+20,305]),
      out:path([u+20,305],[-770,305],[-770,485],[-700,485])
    }))};
}

// Runway endpoints and apron positions from the four island/Java landmarks.
const legacy=[
  ['BXW','Harun Thohir',[646302,-50588,647230,-50567],[646560,-50450]],
  ['WARP','Pagerungan',[1006276,85415,1007010,85940],[1006540,85725]],
  ['KWB','Dewadaru',[402484,-42656,403608,-41707],[403130,-41960]],
  ['CJN','Nusawiru',[182365.33,170308.82,183703.37,169886.84],[182963,170275]]
].map(([code,name,line,[x,z]])=>({code,id:code,name,x:0,z:0,strips:[[line]],paths:[],
  areas:[['apron',[x-10,z-10,x+10,z-10,x+10,z+10,x-10,z+10]]]}));

const codes=new Set([...routes.flatMap(r=>[r.from,r.to]),...regional.flatMap(([a,b])=>[a,b])]);
export const domesticFields=[bali(),...[...layouts,...legacy].filter(a=>a.code!=='SRG'&&codes.has(a.code)&&a.strips.length).map(mappedField)];
export const domesticLinks=routes.map(({from,to,points,plan})=>
  [from,to,points,from==='CGK'&&['DPS','UPG','KNO'].includes(to)?65:155,'GA ID JT QG',null,plan]);

// Curug training SOP, figure 3.5. Reconstruct the intermediate positions
// from the published magnetic legs, anchored at Budiarto.
function trainingRoute(){
  const origin=domesticFields.find(f=>f.iata==='RTO');
  let {x,z}=origin;
  return [
    ['GOLFI',80,5],['CABAI',121,9],['DEPOK',106,4],['BARUS',107,17],
    ['KRAWA',54,15],['LABAN',56,10],['NUKAN',90,25],['NALAT',112,8],
    ['BONGA',122,9],['IMU',77,14],['JAMBE',150,12],['CA',150,13]
  ].map(([id,bearing,nm])=>{
    const angle=bearing*Math.PI/180;
    x+=Math.sin(angle)*nm*1852;
    z-=Math.cos(angle)*nm*1852;
    return [id,LON0+x/KX,LAT0-z/KY];
  });
}
// Published airway segments, in origin-to-destination order. Sources in docs/java-flights.md.
const airways={
  W18:[["DKI",107.03552,-5.96119],["PAPMU",107.91078,-5.67825],["AKSOX",109.04833,-5.29667],["SPIKO",110.42333,-4.87667],["SUMDI",111.22972,-4.61722],["DUNIA",113.14167,-3.96667],["DOSDO",113.725,-3.77],["BDM",114.73149,-3.4368],["TUTKU",115.84361,-2.32306],["BPN",116.94031,-1.24575],["MABOT",117.16548,0.41378],["SOSVO",117.41768,2.27239],["TRK",117.56164,3.32561]],
  W66:[["JPA",140.51667,-2.57839],["IDINA",140.56611,-4.26222],["DORKU",140.57833,-4.845],["UPNUM",140.26667,-6.11167],["MKE",140.41711,-8.52261]],
  JPA1:[["JAYAPURA",140.51667,-2.57839],["UBUM",140.53151,-2.91363],["KUPRIK",140.56063,-3.41495],["JEFTA",140.59197,-3.91754],["MEAU",140.61285,-4.25149],["MIPOL",140.635,-4.6063],["KIWIROK",140.7394,-4.71343],["KUBIBKOP",140.71675,-4.7761],["KUAGUL",140.66186,-4.83701],["OKSIBIL",140.63028,-4.90722]],
  TUNDUNG:[["MALINAU",116.61636,3.57376],["ABM MT. SONDANG",116.87787,3.14758],["TANJUNG SELOR",117.37323,2.83747],["TUNDUNG ISLAND",117.6048,2.89618],["TANJUNG PASIR",117.62933,3.25502],["TRK",117.56164,3.32561]]
};
const corridors={
  CGKTRK:airways.W18,BPNTRK:airways.W18.slice(9),LNUTRK:airways.TUNDUNG,
  DJJMKQ:airways.W66,DJJOKL:airways.JPA1,DJJWAJK:airways.JPA1.slice(0,7),
  RTOCBN:trainingRoute()
};
// Numeric sources identify Hubud profiles. Named sources are in docs/java-flights.md.
for(const [from,to,source,category] of regional){
  const shortest=Math.min(...domesticFields.filter(f=>f.iata===from||f.iata===to).map(f=>f.length));
  const type=shortest<1150||category==='Latihan'||['NPO','TJG','CXP','BXT'].includes(to)?'STOL':shortest<1900?'AT72':'A320';
  const via=corridors[from+to]??'';
  domesticLinks.push([from,to,via,300,'SIM',type,null,source,category]);
}
