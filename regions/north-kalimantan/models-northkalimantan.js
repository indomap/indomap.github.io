import { sites as regencynunukan } from './regency-nunukan/landmark.js';
import { sites as regencymalinau } from './regency-malinau/landmark.js';
import { province } from '../kalimantan.js';
import { sites as regencybulungan } from './regency-bulungan/landmark.js';
import { sites as tarakan } from './tarakan/landmark.js';

export const {plans,rows}=province('Kalimantan Utara',[...regencybulungan,...tarakan,...regencymalinau,...regencynunukan]);
