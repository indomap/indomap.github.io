import { province } from '../province-kit.js';
import { sites as makassar } from './makassar/landmark.js';
import { sites as regencytorajautara } from './regency-toraja-utara/landmark.js';

export const {plans,rows}=province('Sulawesi Selatan',[...makassar,...regencytorajautara]);
