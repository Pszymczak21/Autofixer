import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import type { Car } from '../types';
import { colors, iconSize, radius, sizes, spacing, typography } from '../theme';
import { formatKm, MAX_MILEAGE_KM, parseMileage } from '../utils/format';

interface Props {
  car: Car;
  mileageKm: number;
  onChangeMileage: (km: number) => void;
}

export function CarHeader({ car, mileageKm, onChangeMileage }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);

  const startEditing = () => {
    setDraft(String(mileageKm));
    setError(null);
    setEditing(true);
  };

  const save = () => {
    const value = parseMileage(draft);
    if (value === null) {
      setError(`Podaj liczbę km od 0 do ${formatKm(MAX_MILEAGE_KM)}`);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    onChangeMileage(value);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setEditing(false);
  };

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.carIcon}>
          <MaterialCommunityIcons name="car-side" size={iconSize.xxl} color={colors.primary} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.carName} numberOfLines={1}>
            {car.name}
          </Text>
          {editing ? (
            <View style={styles.editRow}>
              <TextInput
                value={draft}
                onChangeText={(t) => {
                  setDraft(t);
                  setError(null);
                }}
                keyboardType="number-pad"
                autoFocus
                selectTextOnFocus
                onSubmitEditing={save}
                returnKeyType="done"
                maxLength={9}
                style={styles.input}
                accessibilityLabel="Przebieg w kilometrach"
              />
              <Text style={styles.unit}>km</Text>
              <Pressable
                onPress={() => setEditing(false)}
                style={styles.iconBtn}
                hitSlop={spacing.sm}
                accessibilityLabel="Anuluj"
              >
                <MaterialCommunityIcons name="close" size={iconSize.lg} color={colors.onDarkMuted} />
              </Pressable>
              <Pressable
                onPress={save}
                style={[styles.iconBtn, styles.saveBtn]}
                hitSlop={spacing.sm}
                accessibilityLabel="Zapisz przebieg"
              >
                <MaterialCommunityIcons name="check" size={iconSize.lg} color={colors.onPrimary} />
              </Pressable>
            </View>
          ) : (
            <Pressable
              onPress={startEditing}
              style={styles.mileageRow}
              hitSlop={spacing.sm}
              accessibilityLabel="Edytuj przebieg"
            >
              <Text style={styles.mileage}>{formatKm(mileageKm)}</Text>
              <MaterialCommunityIcons name="pencil" size={iconSize.sm} color={colors.onDarkMuted} />
            </Pressable>
          )}
        </View>
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.dark,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.inset,
    paddingVertical: spacing.xl,
  },
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xl },
  carIcon: {
    width: sizes.avatar,
    height: sizes.avatar,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carName: { ...typography.itemTitleSmall, color: colors.onDarkMuted },
  mileageRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, alignSelf: 'flex-start' },
  mileage: { ...typography.display, color: colors.onDark },
  editRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  input: {
    ...typography.display,
    flex: 1,
    color: colors.onDark,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    paddingVertical: 0,
  },
  unit: { ...typography.body, color: colors.onDarkMuted },
  iconBtn: {
    width: sizes.iconButton,
    height: sizes.iconButton,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.onDarkSubtle,
  },
  saveBtn: { backgroundColor: colors.primary },
  error: { ...typography.caption, color: colors.onDarkError, marginTop: spacing.sm },
});
