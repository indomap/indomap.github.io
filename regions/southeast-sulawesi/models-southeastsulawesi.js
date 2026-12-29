import { sites as regencykolaka } from './regency-kolaka/landmark.js';
import { province } from '../province-kit.js';
import { sites as kendari } from './kendari/landmark.js';
import { sites as baubau } from './baubau/landmark.js';

export const {plans,rows}=province('Sulawesi Tenggara',[...kendari,...baubau,...regencykolaka]);
