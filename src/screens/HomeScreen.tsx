import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { sampleData } from '../data';
import type { SelectedItem, ServiceItem } from '../types';
import { colors, spacing, typography } from '../theme';
import { useCarState, type ServiceRecord } from '../hooks/useCarState';
import { sortServicesByUrgency } from '../utils/service';
import { CarHeader } from '../components/CarHeader';
import { ServiceRow } from '../components/ServiceRow';
import { PartsSection } from '../components/PartsSection';
import { UndoSnackbar } from '../components/UndoSnackbar';
import { Card } from '../components/ui/Card';
import { ItemDetailsSheet } from './ItemDetailsSheet';

interface UndoInfo {
  id: number;
  serviceId: string;
  serviceName: string;
  previous: ServiceRecord | undefined;
}

/** Car with mileage, periodic services sorted by urgency and part categories. */
export function HomeScreen() {
  const { car, services: baseServices, partCategories, mechanicTips } = sampleData;
  const { mileageKm, updateMileage, services, markServiceDone, restoreServiceRecord, loaded } = useCarState(
    car.mileageKm,
    baseServices,
  );
  const [selected, setSelected] = useState<SelectedItem | null>(null);
  const [undo, setUndo] = useState<UndoInfo | null>(null);

  const sortedServices = useMemo(() => sortServicesByUrgency(services, mileageKm), [services, mileageKm]);

  const handleServiceDone = useCallback(
    (service: ServiceItem) => {
      const previous = markServiceDone(service.id);
      setUndo({ id: Date.now(), serviceId: service.id, serviceName: service.name, previous });
    },
    [markServiceDone],
  );

  const handleUndo = useCallback(() => {
    if (!undo) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    restoreServiceRecord(undo.serviceId, undo.previous);
    setUndo(null);
  }, [undo, restoreServiceRecord]);

  const hideUndo = useCallback(() => setUndo(null), []);
  const handleSheetClosed = useCallback(() => setSelected(null), []);

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.flex} edges={['top', 'left', 'right']}>
        <StatusBar style="dark" />
        {!loaded ? (
          <View style={styles.loading}>
            <ActivityIndicator color={colors.primary} />
          </View>
        ) : (
          <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
              <Text style={styles.screenTitle}>Autofixer</Text>

              <CarHeader car={car} mileageKm={mileageKm} onChangeMileage={updateMileage} />

              <Text style={styles.sectionTitle}>Serwis okresowy</Text>
              <Card divided>
                {sortedServices.map(({ service, progress }) => (
                  <ServiceRow
                    key={service.id}
                    service={service}
                    progress={progress}
                    onPress={(item) => setSelected({ kind: 'service', item })}
                  />
                ))}
              </Card>

              <Text style={styles.sectionTitle}>Części samochodowe</Text>
              <PartsSection
                categories={partCategories}
                onPressPart={(item, category) => setSelected({ kind: 'part', item, category })}
              />
            </ScrollView>
          </KeyboardAvoidingView>
        )}
      </SafeAreaView>

      {/* Overlays live outside the safe area so the backdrop covers the whole screen. */}
      <ItemDetailsSheet
        selected={selected}
        mileageKm={mileageKm}
        tips={mechanicTips}
        onClosed={handleSheetClosed}
        onServiceDone={handleServiceDone}
      />

      {undo && (
        <UndoSnackbar
          key={undo.id}
          message={`„${undo.serviceName}” oznaczono jako zrobione`}
          onUndo={handleUndo}
          onHide={hideUndo}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: spacing.screen, paddingBottom: spacing.huge },
  screenTitle: { ...typography.screenTitle, marginBottom: spacing.xl },
  sectionTitle: { ...typography.sectionTitle, marginTop: spacing.xxxl, marginBottom: spacing.md },
});
