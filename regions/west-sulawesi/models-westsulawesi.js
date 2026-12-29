import { sites as regencymamasa } from './regency-mamasa/landmark.js';
import { sites as regencypolewalimandar } from './regency-polewali-mandar/landmark.js';
import { sites as regencymajene } from './regency-majene/landmark.js';
import { province } from '../province-kit.js';
import { sites as regencymamuju } from './regency-mamuju/landmark.js';

export const {plans,rows}=province('Sulawesi Barat',[...regencymamuju,...regencymajene,...regencypolewalimandar,...regencymamasa]);
