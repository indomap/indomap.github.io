import { province } from '../province-kit.js';
import { sites as jayapura } from './jayapura/landmark.js';
import { sites as kabJayapura } from './regency-jayapura/landmark.js';

export const {plans,rows}=province('Papua',[...jayapura,...kabJayapura]);
