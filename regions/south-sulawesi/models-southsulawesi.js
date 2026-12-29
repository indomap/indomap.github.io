import { sites as regencybulukumba } from './regency-bulukumba/landmark.js';
import { sites as regencybone } from './regency-bone/landmark.js';
import { sites as regencysoppeng } from './regency-soppeng/landmark.js';
import { sites as parepare } from './parepare/landmark.js';
import { sites as regencytanatoraja } from './regency-tana-toraja/landmark.js';
import { sites as regencygowa } from './regency-gowa/landmark.js';
import { province } from '../province-kit.js';
import { sites as makassar } from './makassar/landmark.js';
import { sites as regencytorajautara } from './regency-toraja-utara/landmark.js';

export const {plans,rows}=province('Sulawesi Selatan',[...makassar,...regencytorajautara,...regencygowa,...regencytanatoraja,...parepare,...regencysoppeng,...regencybone,...regencybulukumba]);
