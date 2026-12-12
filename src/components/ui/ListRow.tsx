import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type AccessibilityRole } from 'react-native';
import { colors, spacing } from '../../theme';

interface Props {
  children: ReactNode;
  onPress: () => void;
  accessibilityLabel?: string;
  accessibilityRole?: AccessibilityRole;
}

/** Tappable row inside a list `Card` – same padding and pressed state everywhere. */
export function ListRow({ children, onPress, accessibilityLabel, accessibilityRole = 'button' }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.inset, paddingVertical: spacing.lg },
  pressed: { backgroundColor: colors.background },
});
