import { useCallback, useEffect, type ReactNode } from 'react';
import { BackHandler, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, motion, radius, shadows, sizes, spacing } from '../theme';
import { SHEET_CLOSE_DISTANCE, SHEET_CLOSE_VELOCITY } from '../constants';

interface Props {
  /** Keep true until onClosed fires – the sheet stays mounted during the close animation. */
  visible: boolean;
  /** Called once the close animation has finished. */
  onClosed: () => void;
  /** Content gets `close`, which animates the sheet out before calling onClosed. */
  children: (close: () => void) => ReactNode;
}

/** Pulling the sheet up gives only this fraction of the finger movement (rubber band). */
const OVERDRAG_RESISTANCE = 0.15;

const hapticLight = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
const hapticMedium = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
const hapticSelection = () => Haptics.selectionAsync();

/** Generic bottom sheet: spring open, drag down / tap backdrop / back button to close, haptics. */
export function BottomSheet({ visible, onClosed, children }: Props) {
  const { height: screenHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const translateY = useSharedValue(screenHeight);
  const sheetHeight = useSharedValue(screenHeight);
  const pastThreshold = useSharedValue(false);
  const closing = useSharedValue(false);

  // Spring in whenever the sheet becomes visible.
  useEffect(() => {
    if (!visible) return;
    closing.set(false);
    translateY.set(screenHeight);
    translateY.set(withSpring(0, motion.sheetSpring));
    hapticMedium();
  }, [visible, screenHeight, translateY, closing]);

  const close = useCallback(() => {
    if (closing.get()) return;
    closing.set(true);
    hapticLight();
    translateY.set(
      withTiming(sheetHeight.get() + spacing.huge, { duration: motion.sheetCloseMs }, (finished) => {
        if (finished) scheduleOnRN(onClosed);
      }),
    );
  }, [closing, onClosed, sheetHeight, translateY]);

  // Android back button closes the sheet instead of leaving the app.
  useEffect(() => {
    if (!visible) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });
    return () => sub.remove();
  }, [visible, close]);

  const pan = usePanGesture({
    activeOffsetY: spacing.md,
    failOffsetX: [-spacing.xxxl, spacing.xxxl],
    onActivate: () => {
      'worklet';
      pastThreshold.set(false);
    },
    onUpdate: (e) => {
      'worklet';
      translateY.set(e.translationY > 0 ? e.translationY : e.translationY * OVERDRAG_RESISTANCE);
      const past = e.translationY > SHEET_CLOSE_DISTANCE;
      if (past !== pastThreshold.get()) {
        pastThreshold.set(past);
        scheduleOnRN(hapticSelection);
      }
    },
    onDeactivate: (e) => {
      'worklet';
      if (e.translationY > SHEET_CLOSE_DISTANCE || e.velocityY > SHEET_CLOSE_VELOCITY) {
        scheduleOnRN(close);
      } else {
        translateY.set(withSpring(0, { ...motion.sheetSpring, velocity: e.velocityY }));
      }
    },
  });

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.get() }] }));
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateY.get(), [0, sheetHeight.get()], [1, 0], Extrapolation.CLAMP),
  }));

  if (!visible) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Animated.View style={[StyleSheet.absoluteFill, styles.backdrop, backdropStyle]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} accessibilityLabel="Zamknij panel" />
      </Animated.View>
      <GestureDetector gesture={pan}>
        <Animated.View
          style={[
            styles.sheet,
            { paddingBottom: insets.bottom + spacing.xxl, maxHeight: screenHeight - insets.top - spacing.sheetTopGap },
            sheetStyle,
          ]}
          onLayout={(e) => sheetHeight.set(e.nativeEvent.layout.height)}
        >
          <View style={styles.handle} />
          {children(close)}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { backgroundColor: colors.backdrop },
  sheet: {
    ...shadows.sheet,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.screen,
  },
  handle: {
    alignSelf: 'center',
    width: sizes.sheetHandleWidth,
    height: sizes.sheetHandleHeight,
    borderRadius: radius.xs,
    backgroundColor: colors.border,
    marginBottom: spacing.xl,
  },
});
