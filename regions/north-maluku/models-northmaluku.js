import { province } from '../province-kit.js';
import { sites as ternate } from './ternate/landmark.js';
import { sites as pulaumorotai } from './regency-pulau-morotai/landmark.js';

export const {plans,rows}=province('Maluku Utara',[...ternate,...pulaumorotai]);
