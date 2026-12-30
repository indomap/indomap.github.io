import { sites as regencylembata } from './regency-lembata/landmark.js';
import { sites as regencyalor } from './regency-alor/landmark.js';
import { province } from '../province-kit.js';

export const {plans,rows}=province("Alor",[...regencyalor,...regencylembata]);
