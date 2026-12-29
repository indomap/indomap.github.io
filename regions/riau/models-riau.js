import { province } from '../province-kit.js';
import { sites as pekanbaru } from './pekanbaru/landmark.js';
import { sites as regencysiak } from './regency-siak/landmark.js';
import { sites as regencykampar } from './regency-kampar/landmark.js';

export const {plans,rows}=province("Riau",[...pekanbaru,...regencysiak,...regencykampar]);
