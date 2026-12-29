import { province } from '../province-kit.js';
import { sites as batam } from './batam/landmark.js';
import { sites as tanjungpinang } from './tanjung-pinang/landmark.js';

export const {plans,rows}=province("Kepulauan Riau",[...batam,...tanjungpinang]);
