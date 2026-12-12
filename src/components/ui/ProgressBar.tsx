import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, sizes } from '../../theme';

interface Props {
  /** 0..1 */
  ratio: number;
  color: string;
  style?: StyleProp<ViewStyle>;
}

export function ProgressBar({ ratio, color, style }: Props) {
  const width = `${Math.min(1, Math.max(0, ratio)) * 100}%` as const;
  return (
    <View style={[styles.track, style]}>
      <View style={[styles.fill, { width, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: sizes.progressBar, borderRadius: radius.xs, backgroundColor: colors.track, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.xs },
});
