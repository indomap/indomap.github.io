import { sites as regencytolikara } from './regency-tolikara/landmark.js';
import { sites as regencymamberamotengah } from './regency-mamberamo-tengah/landmark.js';
import { sites as regencyyalimo } from './regency-yalimo/landmark.js';
import { sites as regencypegununganbintang } from './regency-pegunungan-bintang/landmark.js';
import { sites as regencylannyjaya } from './regency-lanny-jaya/landmark.js';
import { sites as regencynduga } from './regency-nduga/landmark.js';
import { sites as regencyyahukimo } from './regency-yahukimo/landmark.js';
import { province } from '../province-kit.js';
import { sites as jayawijaya } from './regency-jayawijaya/landmark.js';

export const {plans,rows}=province('Papua Pegunungan',[...jayawijaya,...regencyyahukimo,...regencynduga,...regencylannyjaya,...regencypegununganbintang,...regencyyalimo,...regencymamberamotengah,...regencytolikara]);
