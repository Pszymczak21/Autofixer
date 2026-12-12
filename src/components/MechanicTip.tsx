import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, iconSize, radius, spacing, typography } from '../theme';

export function MechanicTip({ text }: { text: string }) {
  return (
    <View style={styles.box}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="lightbulb-on-outline" size={iconSize.sm} color={colors.primary} />
        <Text style={styles.title}>Wskazówka mechanika</Text>
      </View>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, padding: spacing.xl, borderRadius: radius.lg, backgroundColor: colors.primarySoft },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { ...typography.smallStrong, color: colors.primary },
  text: { ...typography.bodySmall, marginTop: spacing.xs },
});
