import { sites as regencymaybrat } from './regency-maybrat/landmark.js';
import { sites as regencysorongselatan } from './regency-sorong-selatan/landmark.js';
import { sites as regencytambrauw } from './regency-tambrauw/landmark.js';
import { sites as regencysorong } from './regency-sorong/landmark.js';
import { province } from '../province-kit.js';
import { sites as sorong } from './sorong/landmark.js';
import { sites as rajaampat } from './regency-raja-ampat/landmark.js';

export const {plans,rows}=province('Papua Barat Daya',[...sorong,...rajaampat,...regencysorong,...regencytambrauw,...regencysorongselatan,...regencymaybrat]);
