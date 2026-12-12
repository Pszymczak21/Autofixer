import { useEffect } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, motion, radius, shadows, spacing, typography } from '../theme';
import { UNDO_TIMEOUT_MS } from '../constants';

interface Props {
  message: string;
  onUndo: () => void;
  onHide: () => void;
}

/** Mount it to show; it hides itself after a few seconds. Give it a new key per message. */
export function UndoSnackbar({ message, onUndo, onHide }: Props) {
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const t = setTimeout(onHide, UNDO_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, [onHide]);

  return (
    <Animated.View
      entering={FadeInDown.springify().damping(motion.snackbarDamping)}
      exiting={FadeOutDown.duration(motion.snackbarExitMs)}
      style={[styles.bar, { bottom: insets.bottom + spacing.screen }]}
      accessibilityLiveRegion="polite"
    >
      <Text style={styles.text} numberOfLines={2}>
        {message}
      </Text>
      <Pressable onPress={onUndo} hitSlop={spacing.lg} accessibilityRole="button">
        <Text style={styles.action}>Cofnij</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bar: {
    ...shadows.floating,
    position: 'absolute',
    left: spacing.screen,
    right: spacing.screen,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
    backgroundColor: colors.dark,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.inset,
  },
  text: { ...typography.body, flex: 1, color: colors.onDark },
  action: { ...typography.value, color: colors.onDarkAccent },
});
