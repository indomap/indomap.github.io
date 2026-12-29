import { province } from '../province-kit.js';
import { sites as sorong } from './sorong/landmark.js';
import { sites as rajaampat } from './regency-raja-ampat/landmark.js';

export const {plans,rows}=province('Papua Barat Daya',[...sorong,...rajaampat]);
