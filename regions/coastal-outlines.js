import outlines from './coastal-outlines.json' with {type:'json'};
import shores from './island-shores.json' with {type:'json'};
import padar from './east-nusa-tenggara/padar.json' with {type:'json'};

// OSM seafront between the southern and northern ends of Anjungan Losari.
const losari=[1391475, 114627, 1391439, 114638, 1391427, 114643, 1391404, 114661, 1391392, 114666, 1391382, 114679, 1391388, 114726, 1391392, 114742, 1391403, 114759, 1391416, 114772, 1391401, 114802, 1391364, 114827, 1391345, 114846, 1391335, 114848, 1391328, 114854, 1391328, 114871, 1391305, 114918, 1391296, 114924, 1391293, 114930, 1391299, 114948, 1391296, 114994, 1391300, 115014, 1391294, 115027, 1391303, 115034];

// Each cut starts and ends on a vertex of the overview. Only refine that
// edition of the shoreline. Work on copies because the overview may be reused.
export function refinedShore(id,rings){
  // OSM Pulau Padar, simplified to 9 m. Match only the coarse overview ring.
  if(id==='flores')return rings.map(r=>r.length===132&&r[0]===1412949&&r[1]===-273987?padar:r);
  if(id==='southwestpapua'){
    // The old overview splits the large island at its southern inlet.
    const old=new Set(['2593601,620371','2593740,620389','2593675,620481','2594100,620620',
      '2593850,620573','2594118,620730','2593804,620739','2591646,622913','2593961,621052','2594725,616099']);
    const keep=rings.filter(r=>!old.has(r[0]+','+r[1]));
    const next=keep.length===rings.length-old.size?keep.concat(outlines.piaynemo):rings;
    return next.some(r=>r.some((x,i)=>!(i%2)&&Math.abs(x-2568147)<2250&&Math.abs(r[i+1]-700954)<2250))
      ?next:next.concat(outlines.wayag);
  }
  // Local OSM shorelines in projected metres. Add Tonton, replace Derawan
  // and splice the four mainland coasts at existing overview vertices.
  const patch=shores[id];
  if(patch?.op==='replace'){
    const {start,line}=patch;
    return rings.map(r=>r[0]===start[0]&&r[1]===start[1]?line:r);
  }
  if(patch?.islands){
    const missing=patch.islands.filter(line=>!rings.some(r=>r[0]===line[0]&&r[1]===line[1]));
    rings=rings.concat(missing);
  }
  if(!patch&&id!=='bali'&&id!=='southsulawesi')return rings;
  const cuts=patch?[patch.line]:id==='southsulawesi'?[losari]:[outlines.ulu,outlines.mel,outlines.kel,outlines.dia,outlines.bro];
  return rings.map(r=>{
    for(const line of cuts){
      const a=r.findIndex((v,i)=>!(i%2)&&v===line[0]&&r[i+1]===line[1]);
      if(a<0)continue;
      const b=r.findIndex((v,i)=>!(i%2)&&v===line.at(-2)&&r[i+1]===line.at(-1));
      if(b<=a)continue;
      r=r.slice(0,a).concat(line,r.slice(b+2));
    }
    return r;
  });
}
