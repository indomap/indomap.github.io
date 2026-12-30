import { sites as regencyhulusungaiselatan } from './regency-hulu-sungai-selatan/landmark.js';
import { sites as regencyhulusungaiutara } from './regency-hulu-sungai-utara/landmark.js';
import { province } from '../kalimantan.js';
import { sites as banjarbaru } from './banjarbaru/landmark.js';
import { sites as banjarmasin } from './banjarmasin/landmark.js';
import { sites as regencybanjar } from './regency-banjar/landmark.js';
import { sites as regencykotabaru } from './regency-kotabaru/landmark.js';
import { sites as regencytanahbumbu } from './regency-tanah-bumbu/landmark.js';

export const {plans,rows}=province('Kalimantan Selatan',[...banjarbaru,...banjarmasin,...regencybanjar,...regencyhulusungaiutara,...regencyhulusungaiselatan,...regencykotabaru,...regencytanahbumbu]);
