import { sites as regencysaburaijua } from './regency-sabu-raijua/landmark.js';
import { sites as regencyrotendao } from './regency-rote-ndao/landmark.js';
import { sites as regencytimortengahutara } from './regency-timor-tengah-utara/landmark.js';
import { sites as regencykupang } from './regency-kupang/landmark.js';
import { sites as regencymalaka } from './regency-malaka/landmark.js';
import { sites as regencytimortengahselatan } from './regency-timor-tengah-selatan/landmark.js';
import { sites as regencybelu } from './regency-belu/landmark.js';
import { sites as kupang } from './kupang/landmark.js';
import { province } from '../province-kit.js';

export const {plans,rows}=province("Timor",[...kupang,...regencybelu,...regencytimortengahselatan,...regencymalaka,...regencykupang,...regencytimortengahutara,...regencyrotendao,...regencysaburaijua]);
