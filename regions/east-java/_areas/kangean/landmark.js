import * as areaRegencySumenep from '../../regency-sumenep/landmark-kangean.js';
import { footprints } from '../../../../src/models/district-plans.js';

const group='Sapudi, Raas dan Kangean',steel=0xb9c0c2,pale=0xe9dfbd,maroon=0x8c2f3f;
export const plans={
  ...areaRegencySumenep.plans()
};
Object.assign(footprints,plans);

const near=(q,list)=>{
  const [x,z,t]=q,c=Math.cos(t),s=Math.sin(t),rows=list.map(([a,b,r])=>[(a-x)*c-(b-z)*s,(a-x)*s+(b-z)*c,r]);
  return (u,v)=>rows.some(([a,b,r])=>Math.hypot(u-a,v-b)<r);
};
export const rows=[
  ...areaRegencySumenep.rows({ group, steel, pale, maroon, plans, near })
];
export const stationSites={};
