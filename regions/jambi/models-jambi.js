import { province } from '../province-kit.js';
import { sites as jambi } from './jambi/landmark.js';
import { sites as regencymuarojambi } from './regency-muaro-jambi/landmark.js';

export const {plans,rows}=province("Jambi",[...jambi,...regencymuarojambi]);
