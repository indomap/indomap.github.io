import { province } from '../province-kit.js';
import { sites as regencylampungselatan } from './regency-lampung-selatan/landmark.js';
import { sites as bandarlampung } from './bandar-lampung/landmark.js';

export const {plans,rows}=province("Lampung",[...regencylampungselatan,...bandarlampung]);
