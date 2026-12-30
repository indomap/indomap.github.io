import outlines from './coastal-outlines.json' with {type:'json'};

// Each cut starts and ends on a vertex of the overview. Only refine that
// edition of the shoreline. Work on copies because the overview may be reused.
export function refinedShore(id,rings){
  if(id==='southwestpapua'){
    // The old overview splits the large island at its southern inlet.
    const old=new Set(['2593601,620371','2593740,620389','2593675,620481','2594100,620620',
      '2593850,620573','2594118,620730','2593804,620739','2591646,622913','2593961,621052','2594725,616099']);
    const keep=rings.filter(r=>!old.has(r[0]+','+r[1]));
    const next=keep.length===rings.length-old.size?keep.concat(outlines.piaynemo):rings;
    return next.some(r=>r.some((x,i)=>!(i%2)&&Math.abs(x-2568147)<2250&&Math.abs(r[i+1]-700954)<2250))
      ?next:next.concat(outlines.wayag);
  }
  if(id!=='bali')return rings;
  return rings.map(r=>{
    for(const key of ['ulu','mel','kel','dia','bro']){
      const line=outlines[key],a=r.findIndex((v,i)=>!(i%2)&&v===line[0]&&r[i+1]===line[1]);
      if(a<0)continue;
      const b=r.findIndex((v,i)=>!(i%2)&&v===line.at(-2)&&r[i+1]===line.at(-1));
      if(b<=a)continue;
      r=r.slice(0,a).concat(line,r.slice(b+2));
    }
    return r;
  });
}
