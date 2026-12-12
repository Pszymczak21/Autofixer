import { Pressable, StyleSheet, Text, type AccessibilityRole, type StyleProp, type ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { IconName } from '../../types';
import { colors, iconSize, pressedOpacity, radius, sizes, spacing, typography } from '../../theme';

type Variant = 'primary' | 'secondary';

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: IconName;
  /** Icon after the label (e.g. "open external") instead of before it. */
  iconAfter?: boolean;
  accessibilityRole?: AccessibilityRole;
  style?: StyleProp<ViewStyle>;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  iconAfter,
  accessibilityRole = 'button',
  style,
}: Props) {
  const textColor = variant === 'primary' ? colors.onPrimary : colors.text;
  const iconEl = icon && <MaterialCommunityIcons name={icon} size={iconSize.md} color={textColor} />;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={accessibilityRole}
      style={({ pressed }) => [styles.base, styles[variant], pressed && styles.pressed, style]}
    >
      {!iconAfter && iconEl}
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      {iconAfter && iconEl}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: sizes.buttonHeight,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.xxl,
  },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  pressed: { opacity: pressedOpacity },
  label: typography.button,
});
