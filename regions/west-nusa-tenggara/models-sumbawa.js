import { sites as regencydompu } from './regency-dompu/landmark.js';
import { sites as regencybima } from './regency-bima/landmark.js';
import { sites as bima } from './bima/landmark.js';
import { sites as regencysumbawabarat } from './regency-sumbawa-barat/landmark.js';
import { sites as regencysumbawa } from './regency-sumbawa/landmark.js';
import { province } from '../province-kit.js';

export const {plans,rows}=province("Sumbawa",[...regencysumbawa,...regencysumbawabarat,...bima,...regencybima,...regencydompu]);
