import type { ComponentProps } from 'react';
import type { MaterialCommunityIcons } from '@expo/vector-icons';

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export interface Car {
  name: string;
  mileageKm: number;
}

export interface ServiceItem {
  id: string;
  name: string;
  icon: IconName;
  intervalKm: number;
  lastDoneKm: number;
  /** ISO date (YYYY-MM-DD) – shown only, wear is computed from km. */
  lastDoneDate: string;
  offerPriceRanges: PriceRange[];
}

/** Number of offers in a price range – what the backend reports instead of exact prices. */
export interface PriceRange {
  fromPln: number;
  toPln: number;
  count: number;
}

export interface Part {
  id: string;
  name: string;
  description: string;
  offerPriceRanges: PriceRange[];
}

export interface PartCategory {
  id: string;
  name: string;
  icon: IconName;
  parts: Part[];
}

export interface AppData {
  car: Car;
  services: ServiceItem[];
  partCategories: PartCategory[];
  mechanicTips: string[];
}

/** Whatever was tapped on the main screen – passed to the drawer. */
export type SelectedItem =
  { kind: 'service'; item: ServiceItem } | { kind: 'part'; item: Part; category: PartCategory };
