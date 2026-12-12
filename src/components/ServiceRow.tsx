import { StyleSheet, Text, View } from 'react-native';
import type { ServiceItem } from '../types';
import { spacing, statusColors, typography } from '../theme';
import type { ServiceProgress } from '../utils/service';
import { formatKm } from '../utils/format';
import { ListRow } from './ui/ListRow';
import { ProgressBar } from './ui/ProgressBar';

interface Props {
  service: ServiceItem;
  progress: ServiceProgress;
  onPress: (service: ServiceItem) => void;
}

export function ServiceRow({ service, progress, onPress }: Props) {
  const status = statusColors[progress.status];
  const overdue = progress.remainingKm <= 0;
  const remainingText = overdue ? `+${formatKm(-progress.remainingKm)}` : formatKm(progress.remainingKm);

  return (
    <ListRow
      onPress={() => onPress(service)}
      accessibilityLabel={`${service.name}, ${status.label}, ${overdue ? 'przekroczono o' : 'zostało'} ${formatKm(
        Math.abs(progress.remainingKm),
      )}`}
    >
      <View style={styles.header}>
        <Text style={styles.name} numberOfLines={1}>
          {service.name}
        </Text>
        <Text style={[styles.remaining, progress.status !== 'ok' && { color: status.fg }]}>{remainingText}</Text>
      </View>
      <ProgressBar ratio={progress.ratio} color={status.fg} style={styles.bar} />
    </ListRow>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.xl },
  name: { ...typography.itemTitle, flex: 1 },
  remaining: typography.value,
  bar: { marginTop: spacing.md },
});
