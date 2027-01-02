import records from './local-details.json' with {type:'json'};
import {indexRecords} from './detail-bands.js';
export * from './detail-layer.js';

// Leaflet and unbundled tools have synchronous access to every record.
export const localRecords=indexRecords(records);
