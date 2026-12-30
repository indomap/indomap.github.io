import { sites as regencysumbatengah } from './regency-sumba-tengah/landmark.js';
import { sites as regencysumbabarat } from './regency-sumba-barat/landmark.js';
import { sites as regencysumbatimur } from './regency-sumba-timur/landmark.js';
import { sites as regencysumbabaratdaya } from './regency-sumba-barat-daya/landmark.js';
import { province } from '../province-kit.js';

export const {plans,rows}=province("Sumba",[...regencysumbabaratdaya,...regencysumbatimur,...regencysumbabarat,...regencysumbatengah]);
