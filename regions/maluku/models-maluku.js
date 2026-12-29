import { province } from '../province-kit.js';
import { sites as ambon } from './ambon/landmark.js';
import { sites as malukutengah } from './regency-maluku-tengah/landmark.js';

export const {plans,rows}=province('Maluku',[...ambon,...malukutengah]);
