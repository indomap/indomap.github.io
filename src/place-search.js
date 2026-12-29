// Only explicit submissions leave the browser. Never send device coordinates.
export async function searchPlaces(query,signal){
  const url=new URL('https://photon.komoot.io/api/');
  url.search=new URLSearchParams({q:query.trim(),bbox:'104.5,-11.2,125.5,-4.8',limit:'25'});
  const response=await fetch(url,{signal,referrerPolicy:'no-referrer',credentials:'omit'});
  if(!response.ok)throw Error('Search failed');
  const {features}=await response.json();
  const results=[];
  for(const feature of features){
    const p=feature?.properties,point=feature?.geometry;
    if(typeof p?.name!=='string'||!p.name.trim()||point?.type!=='Point'||!Array.isArray(point.coordinates))continue;
    const [lon,lat]=point.coordinates;
    if(!Number.isFinite(lon)||!Number.isFinite(lat)||p.countrycode!=='ID')continue;
    const parts=[p.street,p.district,p.city,p.county,p.state].filter(s=>typeof s==='string'&&s&&s!==p.name);
    results.push({name:p.name,address:[...new Set(parts)].join(', '),lon,lat});
  }
  return results;
}
