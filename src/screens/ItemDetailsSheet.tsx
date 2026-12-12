import { useMemo, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import type { SelectedItem, ServiceItem } from '../types';
import { motion, spacing, typography } from '../theme';
import { OFFERS_URL } from '../constants';
import { getPriceStats } from '../utils/prices';
import { BottomSheet } from '../components/BottomSheet';
import { PriceHistogram } from '../components/PriceHistogram';
import { ServiceStatusCard } from '../components/ServiceStatusCard';
import { MechanicTip } from '../components/MechanicTip';
import { PartImage } from '../components/PartImage';
import { Button } from '../components/ui/Button';

interface Props {
  selected: SelectedItem | null;
  mileageKm: number;
  tips: string[];
  onClosed: () => void;
  onServiceDone: (service: ServiceItem) => void;
}

/** Details of a service or part, shown in a bottom sheet over the home screen. */
export function ItemDetailsSheet({ selected, mileageKm, tips, onClosed, onServiceDone }: Props) {
  return (
    <BottomSheet visible={selected !== null} onClosed={onClosed}>
      {(close) =>
        selected && (
          <SheetContent
            // new key per item -> content remounts, so tip/image are re-rolled and entry animations replay
            key={selected.item.id}
            selected={selected}
            mileageKm={mileageKm}
            tips={tips}
            onDone={(service) => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              onServiceDone(service);
              close();
            }}
          />
        )
      }
    </BottomSheet>
  );
}

let lastTipIndex = -1;

/** Random tip, never the same one twice in a row. */
function pickTip(tips: string[]): string {
  if (tips.length === 0) return '';
  let i = Math.floor(Math.random() * tips.length);
  if (tips.length > 1 && i === lastTipIndex) i = (i + 1) % tips.length;
  lastTipIndex = i;
  return tips[i];
}

/** Items slide in one after another. */
function enter(order: number) {
  return FadeInDown.delay(motion.enterBaseDelayMs + order * motion.enterStaggerMs)
    .springify()
    .damping(motion.enterDamping);
}

function openOffers() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  Linking.openURL(OFFERS_URL).catch((e) => console.warn('Nie udało się otworzyć strony ofert', e));
}

interface ContentProps {
  selected: SelectedItem;
  mileageKm: number;
  tips: string[];
  onDone: (service: ServiceItem) => void;
}

function SheetContent({ selected, mileageKm, tips, onDone }: ContentProps) {
  const { item } = selected;
  const [tip] = useState(() => pickTip(tips));
  const [imageSeed] = useState(() => Math.floor(Math.random() * 1_000_000));
  const stats = useMemo(() => getPriceStats(item.offerPriceRanges), [item.offerPriceRanges]);

  const subtitle =
    selected.kind === 'service' ? 'Serwis okresowy' : `${selected.category.name} · ${selected.item.description}`;

  return (
    <View style={styles.content}>
      <Animated.View entering={enter(0)}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </Animated.View>

      {selected.kind === 'service' && (
        <Animated.View entering={enter(1)}>
          <ServiceStatusCard service={selected.item} mileageKm={mileageKm} />
        </Animated.View>
      )}

      <Animated.View entering={enter(2)} style={styles.mediaRow}>
        <PartImage seed={imageSeed} />
        <MechanicTip text={tip} />
      </Animated.View>

      <Animated.View entering={enter(3)}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Ceny ofert</Text>
          {stats && <Text style={styles.sectionMeta}>{stats.totalOffers} ofert · przedziały w zł</Text>}
        </View>
        {stats ? <PriceHistogram stats={stats} /> : <Text style={styles.sectionMeta}>Brak ofert dla tej pozycji</Text>}
      </Animated.View>

      <Animated.View entering={enter(4)} style={styles.actions}>
        {selected.kind === 'service' && (
          <Button
            label="Zrobione"
            icon="check"
            variant="secondary"
            onPress={() => onDone(selected.item)}
            style={styles.secondaryAction}
          />
        )}
        <Button
          label="Zobacz oferty"
          icon="open-in-new"
          iconAfter
          accessibilityRole="link"
          onPress={openOffers}
          style={styles.primaryAction}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.xl },
  title: typography.sheetTitle,
  subtitle: { ...typography.caption, marginTop: spacing.xxs },
  mediaRow: { flexDirection: 'row', gap: spacing.xl },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  sectionTitle: typography.subsectionTitle,
  sectionMeta: typography.small,
  actions: { flexDirection: 'row', gap: spacing.lg, marginTop: spacing.xs },
  secondaryAction: { flex: 1 },
  primaryAction: { flex: 2 },
});
