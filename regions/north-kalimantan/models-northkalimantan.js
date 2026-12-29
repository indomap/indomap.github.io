import { province } from '../kalimantan.js';
import { sites as regencybulungan } from './regency-bulungan/landmark.js';
import { sites as tarakan } from './tarakan/landmark.js';

export const {plans,rows}=province('Kalimantan Utara',[...regencybulungan,...tarakan]);
