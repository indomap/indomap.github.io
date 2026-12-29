import { sites as regencygorontalo } from './regency-gorontalo/landmark.js';
import { province } from '../province-kit.js';
import { sites as gorontalo } from './gorontalo/landmark.js';

export const {plans,rows}=province('Gorontalo',[...gorontalo,...regencygorontalo]);
