import { sites as regencydogiyai } from './regency-dogiyai/landmark.js';
import { sites as regencydeiyai } from './regency-deiyai/landmark.js';
import { sites as regencypuncak } from './regency-puncak/landmark.js';
import { sites as regencypaniai } from './regency-paniai/landmark.js';
import { sites as regencyintanjaya } from './regency-intan-jaya/landmark.js';
import { sites as regencypuncakjaya } from './regency-puncak-jaya/landmark.js';
import { province } from '../province-kit.js';
import { sites as mimika } from './regency-mimika/landmark.js';
import { sites as nabire } from './regency-nabire/landmark.js';

export const {plans,rows}=province('Papua Tengah',[...mimika,...nabire,...regencypuncakjaya,...regencyintanjaya,...regencypaniai,...regencypuncak,...regencydeiyai,...regencydogiyai]);
