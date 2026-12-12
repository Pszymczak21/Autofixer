import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSpring } from 'react-native-reanimated';
import { colors, motion, radius, sizes, spacing, typography } from '../theme';
import { formatPln, formatPriceRange, type PriceStats } from '../utils/prices';

/** Room above the bars for the count labels. */
const LABEL_SPACE = 18;

export function PriceHistogram({ stats }: { stats: PriceStats }) {
  const maxCount = Math.max(...stats.ranges.map((r) => r.count), 1);

  return (
    <View>
      <View style={styles.bars}>
        {stats.ranges.map((range, i) => (
          <Bar
            key={range.fromPln}
            index={i}
            count={range.count}
            ratio={range.count / maxCount}
            highlighted={i === stats.medianIndex}
          />
        ))}
      </View>
      <View style={styles.axis}>
        {stats.ranges.map((range) => (
          <Text key={range.fromPln} style={styles.axisLabel} numberOfLines={1}>
            {range.fromPln}–{range.toPln}
          </Text>
        ))}
      </View>

      <View style={styles.statsRow}>
        <Stat label="Najtaniej" value={`od ${formatPln(stats.minPln)}`} />
        <Stat label="Typowa cena" value={formatPriceRange(stats.ranges[stats.medianIndex])} accent />
        <Stat label="Najdrożej" value={`do ${formatPln(stats.maxPln)}`} />
      </View>
    </View>
  );
}

interface BarProps {
  index: number;
  count: number;
  ratio: number;
  highlighted: boolean;
}

function Bar({ index, count, ratio, highlighted }: BarProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(
      withDelay(motion.chartStartDelayMs + index * motion.barStaggerMs, withSpring(ratio, motion.barSpring)),
    );
  }, [index, progress, ratio]);

  const barStyle = useAnimatedStyle(() => ({ height: Math.max(0, progress.get()) * sizes.chartHeight }));
  const labelStyle = useAnimatedStyle(() => ({ opacity: Math.min(1, progress.get() * 3) }));

  return (
    <View style={styles.barSlot}>
      <Animated.Text style={[styles.count, highlighted && styles.countHighlighted, labelStyle]}>
        {count > 0 ? count : ''}
      </Animated.Text>
      <Animated.View style={[styles.bar, highlighted && styles.barHighlighted, barStyle]} />
    </View>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, accent && styles.statAccent]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bars: { flexDirection: 'row', alignItems: 'flex-end', height: sizes.chartHeight + LABEL_SPACE, gap: spacing.sm },
  barSlot: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  bar: {
    width: '100%',
    borderTopLeftRadius: radius.sm,
    borderTopRightRadius: radius.sm,
    backgroundColor: colors.chartBar,
  },
  barHighlighted: { backgroundColor: colors.chartBarHighlight },
  count: { ...typography.tiny, fontWeight: '600', marginBottom: spacing.xxs },
  countHighlighted: { color: colors.chartBarHighlight },
  axis: {
    flexDirection: 'row',
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.xs,
  },
  axisLabel: { ...typography.micro, flex: 1, textAlign: 'center' },
  statsRow: { flexDirection: 'row', marginTop: spacing.lg },
  stat: { flex: 1, alignItems: 'center' },
  statLabel: typography.tiny,
  statValue: { ...typography.value, marginTop: spacing.xxs },
  statAccent: { color: colors.primary },
});
