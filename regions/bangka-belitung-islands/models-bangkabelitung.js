import { province } from '../province-kit.js';
import { sites as regencybelitungtimur } from './regency-belitung-timur/landmark.js';
import { sites as regencybelitung } from './regency-belitung/landmark.js';
import { sites as pangkalpinang } from './pangkal-pinang/landmark.js';

export const {plans,rows}=province("Kepulauan Bangka Belitung",[...regencybelitungtimur,...regencybelitung,...pangkalpinang]);
