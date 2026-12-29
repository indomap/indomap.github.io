import { sites as bitung } from './bitung/landmark.js';
import { sites as regencyminahasautara } from './regency-minahasa-utara/landmark.js';
import { sites as tomohon } from './tomohon/landmark.js';
import { province } from '../province-kit.js';
import { sites as manado } from './manado/landmark.js';

export const {plans,rows}=province('Sulawesi Utara',[...manado,...tomohon,...regencyminahasautara,...bitung]);
