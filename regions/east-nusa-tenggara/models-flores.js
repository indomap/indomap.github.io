import { sites as regencynagekeo } from './regency-nagekeo/landmark.js';
import { sites as regencymanggaraitimur } from './regency-manggarai-timur/landmark.js';
import { sites as regencyflorestimur } from './regency-flores-timur/landmark.js';
import { sites as regencysikka } from './regency-sikka/landmark.js';
import { sites as regencyende } from './regency-ende/landmark.js';
import { sites as regencyngada } from './regency-ngada/landmark.js';
import { sites as regencymanggaraibarat } from './regency-manggarai-barat/landmark.js';
import { sites as regencymanggarai } from './regency-manggarai/landmark.js';
import { province } from '../province-kit.js';

export const {plans,rows}=province("Flores",[...regencymanggarai,...regencymanggaraibarat,...regencyngada,...regencyende,...regencysikka,...regencyflorestimur,...regencymanggaraitimur,...regencynagekeo]);
// Fit the trail without clearing the vegetation across the entire hillside.
for(const row of rows){
  if(row.id==='ntPulauPadar')row.pad=790;
  if(row.id==='ntDanauKelimutu')row.pad=322;
}
