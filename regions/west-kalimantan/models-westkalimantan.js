import { sites as regencysanggau } from './regency-sanggau/landmark.js';
import { sites as regencylandak } from './regency-landak/landmark.js';
import { sites as regencysambas } from './regency-sambas/landmark.js';
import { province } from '../kalimantan.js';
import { sites as pontianak } from './pontianak/landmark.js';

import { sites as sintang } from './regency-sintang/landmark.js';
export const {plans,rows}=province('Kalimantan Barat',[...pontianak,...regencysambas,...regencylandak,...regencysanggau,...sintang]);
