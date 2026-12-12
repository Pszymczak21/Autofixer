import type { ServiceItem } from '../types';

export type ServiceStatus = 'ok' | 'soon' | 'overdue';

export interface ServiceProgress {
  /** km driven since the service was last done (never negative). */
  usedKm: number;
  /** km left until the next service; negative when overdue. */
  remainingKm: number;
  /** usedKm / intervalKm, clamped to 0..1 – for the progress bar. */
  ratio: number;
  status: ServiceStatus;
  dueAtKm: number;
}

/** From this share of the interval on, the service is flagged as "soon". */
export const SOON_THRESHOLD = 0.85;

export function getServiceProgress(service: ServiceItem, mileageKm: number): ServiceProgress {
  const usedKm = Math.max(0, mileageKm - service.lastDoneKm);
  const remainingKm = service.intervalKm - usedKm;
  const rawRatio = usedKm / service.intervalKm;

  let status: ServiceStatus = 'ok';
  if (remainingKm <= 0) status = 'overdue';
  else if (rawRatio >= SOON_THRESHOLD) status = 'soon';

  return {
    usedKm,
    remainingKm,
    ratio: Math.min(1, rawRatio),
    status,
    dueAtKm: service.lastDoneKm + service.intervalKm,
  };
}

/** Services with their progress, most urgent first (fewest km left / most km overdue). */
export function sortServicesByUrgency(services: ServiceItem[], mileageKm: number) {
  return services
    .map((service) => ({ service, progress: getServiceProgress(service, mileageKm) }))
    .sort((a, b) => a.progress.remainingKm - b.progress.remainingKm);
}
