import { colors } from './colors';
import type { ServiceStatus } from '../utils/service';

export { colors } from './colors';
export { spacing, radius, sizes, iconSize } from './metrics';
export { typography } from './typography';
export { shadows, pressedOpacity, motion } from './effects';

export const statusColors: Record<ServiceStatus, { fg: string; bg: string; label: string }> = {
  ok: { fg: colors.ok, bg: colors.okSoft, label: 'OK' },
  soon: { fg: colors.soon, bg: colors.soonSoft, label: 'Wkrótce' },
  overdue: { fg: colors.overdue, bg: colors.overdueSoft, label: 'Po terminie' },
};
