import { province } from '../kalimantan.js';
import { sites as banjarbaru } from './banjarbaru/landmark.js';
import { sites as banjarmasin } from './banjarmasin/landmark.js';
import { sites as regencybanjar } from './regency-banjar/landmark.js';

export const {plans,rows}=province('Kalimantan Selatan',[...banjarbaru,...banjarmasin,...regencybanjar]);
