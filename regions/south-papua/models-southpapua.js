import { province } from '../province-kit.js';
import { sites as asmat } from './regency-asmat/landmark.js';
import { sites as merauke } from './regency-merauke/landmark.js';

export const {plans,rows}=province('Papua Selatan',[...asmat,...merauke]);
