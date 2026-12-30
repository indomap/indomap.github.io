import { sites as regencyserambagianbarat } from './regency-seram-bagian-barat/landmark.js';
import { sites as regencymalukutenggara } from './regency-maluku-tenggara/landmark.js';
import { sites as regencymalukubaratdaya } from './regency-maluku-barat-daya/landmark.js';
import { sites as regencyserambagiantimur } from './regency-seram-bagian-timur/landmark.js';
import { sites as regencykepulauantanimbar } from './regency-kepulauan-tanimbar/landmark.js';
import { sites as regencykepulauanaru } from './regency-kepulauan-aru/landmark.js';
import { sites as tual } from './tual/landmark.js';
import { sites as regencyburuselatan } from './regency-buru-selatan/landmark.js';
import { sites as regencyburu } from './regency-buru/landmark.js';
import { province } from '../province-kit.js';
import { sites as ambon } from './ambon/landmark.js';
import { sites as malukutengah } from './regency-maluku-tengah/landmark.js';

export const {plans,rows}=province('Maluku',[...ambon,...malukutengah,...regencyburu,...regencyburuselatan,...tual,...regencykepulauanaru,...regencykepulauantanimbar,...regencyserambagiantimur,...regencymalukubaratdaya,...regencymalukutenggara,...regencyserambagianbarat]);
