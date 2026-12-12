import { useCallback, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ServiceItem } from '../types';

const MILEAGE_KEY = 'autofixer/mileageKm';
const SERVICES_KEY = 'autofixer/serviceRecords';

/** Last time a service was done – overrides the value from sample data. */
export interface ServiceRecord {
  lastDoneKm: number;
  lastDoneDate: string;
}

type ServiceRecords = Record<string, ServiceRecord>;

function todayIso(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function persist(key: string, value: unknown) {
  AsyncStorage.setItem(key, JSON.stringify(value)).catch((e) => console.warn(`Nie udało się zapisać ${key}`, e));
}

/**
 * Car state: mileage plus service records. Starts from the sample data and is
 * replaced by what was saved on the device; every change is persisted.
 */
export function useCarState(initialMileageKm: number, baseServices: ServiceItem[]) {
  const [mileageKm, setMileageKm] = useState(initialMileageKm);
  const [records, setRecords] = useState<ServiceRecords>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.multiGet([MILEAGE_KEY, SERVICES_KEY])
      .then(([[, mileage], [, services]]) => {
        if (!active) return;
        const km = mileage === null ? NaN : Number(mileage);
        if (Number.isFinite(km)) setMileageKm(km);
        if (services) setRecords(JSON.parse(services) as ServiceRecords);
      })
      .catch((e) => console.warn('Nie udało się odczytać danych auta', e))
      .finally(() => active && setLoaded(true));
    return () => {
      active = false;
    };
  }, []);

  const updateMileage = useCallback((km: number) => {
    setMileageKm(km);
    persist(MILEAGE_KEY, km);
  }, []);

  const setRecord = useCallback(
    (serviceId: string, record: ServiceRecord | undefined) => {
      const next = { ...records };
      if (record) next[serviceId] = record;
      else delete next[serviceId];
      setRecords(next);
      persist(SERVICES_KEY, next);
    },
    [records],
  );

  /** Marks a service as done at the current mileage. Returns the previous record for undo. */
  const markServiceDone = useCallback(
    (serviceId: string) => {
      const previous = records[serviceId];
      setRecord(serviceId, { lastDoneKm: mileageKm, lastDoneDate: todayIso() });
      return previous;
    },
    [mileageKm, records, setRecord],
  );

  const services = useMemo(
    () => baseServices.map((s) => (records[s.id] ? { ...s, ...records[s.id] } : s)),
    [baseServices, records],
  );

  return { mileageKm, updateMileage, services, markServiceDone, restoreServiceRecord: setRecord, loaded };
}
