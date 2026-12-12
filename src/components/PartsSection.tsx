import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import type { Part, PartCategory } from '../types';
import { colors, iconSize, radius, spacing, typography } from '../theme';
import { Card } from './ui/Card';
import { ListRow } from './ui/ListRow';

interface Props {
  categories: PartCategory[];
  onPressPart: (part: Part, category: PartCategory) => void;
}

export function PartsSection({ categories, onPressPart }: Props) {
  const [activeId, setActiveId] = useState(categories[0]?.id);
  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  if (!active) return null;

  const selectCategory = (id: string) => {
    if (id === active.id) return;
    Haptics.selectionAsync();
    setActiveId(id);
  };

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        // bleed to screen edges while keeping the first/last chip aligned with content
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabs}
      >
        {categories.map((c) => {
          const selected = c.id === active.id;
          return (
            <Pressable
              key={c.id}
              onPress={() => selectCategory(c.id)}
              style={[styles.tab, selected && styles.tabSelected]}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
            >
              <MaterialCommunityIcons
                name={c.icon}
                size={iconSize.sm}
                color={selected ? colors.onDark : colors.textMuted}
              />
              <Text style={[styles.tabText, selected && styles.tabTextSelected]}>{c.name}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Card divided style={styles.list}>
        {active.parts.map((part) => (
          <ListRow key={part.id} onPress={() => onPressPart(part, active)}>
            <View style={styles.row}>
              <View style={styles.flex}>
                <Text style={styles.partName}>{part.name}</Text>
                <Text style={styles.partDesc}>{part.description}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={iconSize.xl} color={colors.textMuted} />
            </View>
          </ListRow>
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  tabsScroll: { marginHorizontal: -spacing.screen },
  tabs: { gap: spacing.md, paddingHorizontal: spacing.screen },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tabSelected: { backgroundColor: colors.dark, borderColor: colors.dark },
  tabText: { ...typography.caption, fontWeight: '600' },
  tabTextSelected: { color: colors.onDark },
  list: { marginTop: spacing.lg },
  row: { flexDirection: 'row', alignItems: 'center' },
  partName: typography.itemTitle,
  partDesc: { ...typography.small, marginTop: spacing.xxs },
});
