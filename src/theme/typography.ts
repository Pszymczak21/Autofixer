import type { TextStyle } from 'react-native';
import { colors } from './colors';

/** Named text styles – spread them into StyleSheet entries and override only what differs. */
export const typography = {
  screenTitle: { fontSize: 24, fontWeight: '800', color: colors.text },
  sheetTitle: { fontSize: 20, fontWeight: '800', color: colors.text },
  display: { fontSize: 22, fontWeight: '800', color: colors.text },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  subsectionTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  button: { fontSize: 15, fontWeight: '700', color: colors.text },
  itemTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  itemTitleSmall: { fontSize: 14, fontWeight: '600', color: colors.text },
  value: { fontSize: 14, fontWeight: '700', color: colors.text },
  body: { fontSize: 14, color: colors.text },
  bodySmall: { fontSize: 13, lineHeight: 18, color: colors.text },
  caption: { fontSize: 13, color: colors.textMuted },
  small: { fontSize: 12, color: colors.textMuted },
  smallStrong: { fontSize: 12, fontWeight: '700', color: colors.textMuted },
  tiny: { fontSize: 11, color: colors.textMuted },
  micro: { fontSize: 9, color: colors.textMuted },
} satisfies Record<string, TextStyle>;
