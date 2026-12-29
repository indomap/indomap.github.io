import { sites as regencysigi } from './regency-sigi/landmark.js';
import { sites as regencyposo } from './regency-poso/landmark.js';
import { province } from '../province-kit.js';
import { sites as palu } from './palu/landmark.js';

export const {plans,rows}=province('Sulawesi Tengah',[...palu,...regencyposo,...regencysigi]);
