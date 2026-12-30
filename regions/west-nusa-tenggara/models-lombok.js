import { sites as regencylomboktimur } from './regency-lombok-timur/landmark.js';
import { sites as regencylomboktengah } from './regency-lombok-tengah/landmark.js';
import { sites as regencylombokutara } from './regency-lombok-utara/landmark.js';
import { sites as regencylombokbarat } from './regency-lombok-barat/landmark.js';
import { sites as mataram } from './mataram/landmark.js';
import { province } from '../province-kit.js';

export const {plans,rows}=province("Lombok",[...mataram,...regencylombokbarat,...regencylombokutara,...regencylomboktengah,...regencylomboktimur]);
