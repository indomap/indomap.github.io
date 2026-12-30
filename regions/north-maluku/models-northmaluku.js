import { sites as regencyhalmaheratengah } from './regency-halmahera-tengah/landmark.js';
import { sites as regencyhalmaherabarat } from './regency-halmahera-barat/landmark.js';
import { sites as regencypulautaliabu } from './regency-pulau-taliabu/landmark.js';
import { sites as regencyhalmaherautara } from './regency-halmahera-utara/landmark.js';
import { sites as regencyhalmaheratimur } from './regency-halmahera-timur/landmark.js';
import { sites as regencykepulauansula } from './regency-kepulauan-sula/landmark.js';
import { sites as regencyhalmaheraselatan } from './regency-halmahera-selatan/landmark.js';
import { sites as tidorekepulauan } from './tidore-kepulauan/landmark.js';
import { province } from '../province-kit.js';
import { sites as ternate } from './ternate/landmark.js';
import { sites as pulaumorotai } from './regency-pulau-morotai/landmark.js';

export const {plans,rows}=province('Maluku Utara',[...ternate,...pulaumorotai,...tidorekepulauan,...regencyhalmaheraselatan,...regencykepulauansula,...regencyhalmaheratimur,...regencyhalmaherautara,...regencypulautaliabu,...regencyhalmaherabarat,...regencyhalmaheratengah]);
