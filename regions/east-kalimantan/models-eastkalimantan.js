import { sites as regencyberau } from './regency-berau/landmark.js';
import { sites as regencypaser } from './regency-paser/landmark.js';
import { sites as balikpapan } from './balikpapan/landmark.js';
import { sites as kutai } from './regency-kutai-kartanegara/landmark.js';
import { province } from '../kalimantan.js';
import { sites as regencypenajampaserutara } from './regency-penajam-paser-utara/landmark.js';
import { sites as samarinda } from './samarinda/landmark.js';

export const {plans,rows}=province('Kalimantan Timur',[...regencypenajampaserutara,...samarinda,...kutai,...balikpapan,...regencypaser,...regencyberau]);
