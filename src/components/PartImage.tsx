import { useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, iconSize, radius, sizes } from '../theme';
import { partImageUrl } from '../constants';

/** Part illustration loaded from the network, with loading and offline states. */
export function PartImage({ seed }: { seed: number }) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <View style={styles.frame}>
      {state !== 'error' && (
        <Image
          source={{ uri: partImageUrl(seed) }}
          style={StyleSheet.absoluteFill}
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          accessibilityLabel="Ilustracja części"
        />
      )}
      {state === 'loading' && <ActivityIndicator color={colors.primary} />}
      {state === 'error' && (
        <MaterialCommunityIcons name="image-off-outline" size={iconSize.xxxl} color={colors.textMuted} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: sizes.thumbnail,
    height: sizes.thumbnail,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
