import raw from './sampleData.json';
import type { AppData } from '../types';

// JSON imports are typed loosely (icon names as plain strings), so cast once here.
export const sampleData = raw as AppData;
