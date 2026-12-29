import * as areaRegencyJepara from '../../regency-jepara/landmark-karimunjawa.js';

import { footprints } from '../../../../src/models/district-plans.js';

const group='Karimunjawa',gold=0xd9b81c,red=0xc9202c;
// Outlines from OSM, or around what the model draws.
export const plans={
  ...areaRegencyJepara.plans()
};
Object.assign(footprints,plans);

const near=(p,list)=>{const rows=list.map(([x,z,r])=>[x-p[0],z-p[1],r]);return (u,v)=>rows.some(([a,b,r])=>Math.hypot(u-a,v-b)<r);};
export const rows=[
  ...areaRegencyJepara.rows({ group, gold, red, plans, near })
];
export const stationSites={};
