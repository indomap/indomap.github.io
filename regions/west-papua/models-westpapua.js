import { sites as regencytelukbintuni } from './regency-teluk-bintuni/landmark.js';
import { sites as regencytelukwondama } from './regency-teluk-wondama/landmark.js';
import { sites as regencypegununganarfak } from './regency-pegunungan-arfak/landmark.js';
import { sites as regencymanokwariselatan } from './regency-manokwari-selatan/landmark.js';
import { sites as regencykaimana } from './regency-kaimana/landmark.js';
import { sites as regencyfakfak } from './regency-fakfak/landmark.js';
import { province } from '../province-kit.js';
import { sites as manokwari } from './regency-manokwari/landmark.js';

export const {plans,rows}=province('Papua Barat',[...manokwari,...regencyfakfak,...regencykaimana,...regencymanokwariselatan,...regencypegununganarfak,...regencytelukwondama,...regencytelukbintuni]);
