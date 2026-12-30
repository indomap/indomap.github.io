// The simplified kilometre-long shore crosses the temple rock. Inset the
// mainland behind it before generating both the terrain and the tidal sand.
// Only refine this particular edge, never a newer, more detailed survey.
export function tanahLotCove(rings){
  for(const r of rings)for(let i=2;i<r.length;i+=2){
    if(r[i-2]!==913798||r[i-1]!==-270528||r[i]!==913148||r[i+1]!==-269564)continue;
    r.splice(i,0,913306,-269798,913306,-269750,913292,-269711,
      913262,-269669,913224,-269644,913195,-269633);
    return;
  }
}
