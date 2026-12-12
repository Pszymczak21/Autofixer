import type { ViewStyle } from 'react-native';
import { colors } from './colors';

/** Shadows for elements floating above the content. */
export const shadows = {
  sheet: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.15,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: -4 },
    elevation: 16,
  },
  floating: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
} satisfies Record<string, ViewStyle>;

/** Opacity of pressed buttons. */
export const pressedOpacity = 0.75;

/** Animation parameters shared across the app. */
export const motion = {
  /** Sheet opening and snapping back after a drag. */
  sheetSpring: { damping: 20, stiffness: 190, mass: 0.9 },
  sheetCloseMs: 220,
  /** Chart bars growing. */
  barSpring: { damping: 14, stiffness: 140 },
  barStaggerMs: 60,
  /** Delay before bars grow, so they rise after the sheet has settled. */
  chartStartDelayMs: 280,
  /** Content items appearing one after another in the sheet. */
  enterBaseDelayMs: 60,
  enterStaggerMs: 70,
  enterDamping: 18,
  snackbarDamping: 16,
  snackbarExitMs: 180,
};
