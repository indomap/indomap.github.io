import { province } from '../province-kit.js';
import { sites as bukittinggi } from './bukittinggi/landmark.js';
import { sites as regencytanahdatar } from './regency-tanah-datar/landmark.js';
import { sites as padang } from './padang/landmark.js';

export const {plans,rows}=province("Sumatera Barat",[...bukittinggi,...regencytanahdatar,...padang]);
