/** Raw palette – use the semantic `colors` below in components, not these. */
const palette = {
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F2F4F7',
  gray100: '#EAECF0',
  gray200: '#E4E7EC',
  gray400: '#98A2B3',
  gray500: '#667085',
  gray800: '#1D2939',
  gray900: '#101828',
  orange50: '#FFF0E6',
  orange200: '#FFD8BF',
  orange300: '#FFB07A',
  orange600: '#E8590C',
  green50: '#E7F8EF',
  green500: '#12B76A',
  amber50: '#FEF4E6',
  amber500: '#F79009',
  red50: '#FEECEB',
  red300: '#FDA29B',
  red500: '#F04438',
};

export const colors = {
  // surfaces
  background: palette.gray50,
  surface: palette.white,
  border: palette.gray200,
  track: palette.gray100,

  // text
  text: palette.gray900,
  textMuted: palette.gray500,

  // brand
  primary: palette.orange600,
  primarySoft: palette.orange50,
  onPrimary: palette.white,

  // dark surfaces (car header, snackbar)
  dark: palette.gray800,
  onDark: palette.white,
  onDarkMuted: palette.gray400,
  onDarkSubtle: 'rgba(255,255,255,0.08)',
  onDarkError: palette.red300,
  onDarkAccent: palette.orange300,

  // status
  ok: palette.green500,
  okSoft: palette.green50,
  soon: palette.amber500,
  soonSoft: palette.amber50,
  overdue: palette.red500,
  overdueSoft: palette.red50,

  // chart
  chartBar: palette.orange200,
  chartBarHighlight: palette.orange600,

  // overlays
  backdrop: 'rgba(16,24,40,0.5)',
  shadow: palette.black,
};
