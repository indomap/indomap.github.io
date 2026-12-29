import { province } from '../province-kit.js';
import { sites as mimika } from './regency-mimika/landmark.js';
import { sites as nabire } from './regency-nabire/landmark.js';

export const {plans,rows}=province('Papua Tengah',[...mimika,...nabire]);
