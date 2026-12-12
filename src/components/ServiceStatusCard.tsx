import { StyleSheet, Text, View } from 'react-native';
import type { ServiceItem } from '../types';
import { colors, radius, spacing, statusColors, typography } from '../theme';
import { getServiceProgress } from '../utils/service';
import { formatDate, formatKm } from '../utils/format';
import { ProgressBar } from './ui/ProgressBar';
import { StatusBadge } from './ui/StatusBadge';

/** Detailed wear of a service: status, km left, progress, interval and last time done. */
export function ServiceStatusCard({ service, mileageKm }: { service: ServiceItem; mileageKm: number }) {
  const progress = getServiceProgress(service, mileageKm);
  const status = statusColors[progress.status];
  const remaining =
    progress.remainingKm > 0
      ? `Zostało ${formatKm(progress.remainingKm)}`
      : `Przekroczono o ${formatKm(-progress.remainingKm)}`;

  return (
    <View style={styles.box}>
      <View style={styles.header}>
        <StatusBadge status={progress.status} />
        <Text style={[styles.remaining, progress.status !== 'ok' && { color: status.fg }]}>{remaining}</Text>
      </View>
      <ProgressBar ratio={progress.ratio} color={status.fg} style={styles.bar} />
      <Text style={styles.meta}>
        Co {formatKm(service.intervalKm)} · ostatnio {formatDate(service.lastDoneDate)} przy{' '}
        {formatKm(service.lastDoneKm)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: spacing.xl, borderRadius: radius.lg, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  remaining: typography.subsectionTitle,
  bar: { marginTop: spacing.lg },
  meta: { ...typography.small, marginTop: spacing.md },
});
