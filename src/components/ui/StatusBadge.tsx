import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, statusColors, typography } from '../../theme';
import type { ServiceStatus } from '../../utils/service';

export function StatusBadge({ status }: { status: ServiceStatus }) {
  const { fg, bg, label } = statusColors[status];
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { borderRadius: radius.pill, paddingHorizontal: spacing.lg, paddingVertical: spacing.xs },
  text: typography.smallStrong,
});
