import { province } from '../province-kit.js';
import { sites as medan } from './medan/landmark.js';
import { sites as regencysamosir } from './regency-samosir/landmark.js';

export const {plans,rows}=province("Sumatera Utara",[...medan,...regencysamosir]);
