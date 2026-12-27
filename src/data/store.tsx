import { createContext, use, useMemo, useState, type ReactNode } from 'react';

import type { DietType, FieldValues } from './forms';
import * as sample from './sample';
import type { Diet, Entry } from './sample';

/** In-memory app state seeded with sample data. It resets when the app restarts. */
type Store = {
  personal: FieldValues;
  medications: Entry[];
  diseases: Entry[];
  diets: Diet[];
  sounds: boolean;
  savePersonal: (values: FieldValues) => void;
  saveMedication: (values: FieldValues, id?: string) => void;
  saveDisease: (values: FieldValues, id?: string) => void;
  saveDiet: (type: DietType, values: FieldValues, id?: string) => void;
  setSounds: (on: boolean) => void;
  reset: () => void;
};

const StoreContext = createContext<Store | null>(null);

let nextId = 1;
/** Replaces the entry with this id, or puts a new one at the top. */
function upsert<T extends Entry>(list: T[], entry: Omit<T, 'id'>, id?: string): T[] {
  if (id && list.some((e) => e.id === id)) return list.map((e) => (e.id === id ? ({ ...entry, id } as T) : e));
  return [{ ...entry, id: `new-${nextId++}` } as T, ...list];
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [personal, setPersonal] = useState<FieldValues>({});
  const [medications, setMedications] = useState(sample.medications);
  const [diseases, setDiseases] = useState(sample.diseases);
  const [diets, setDiets] = useState(sample.dietEntries);
  const [sounds, setSounds] = useState(true);

  const value = useMemo<Store>(
    () => ({
      personal,
      medications,
      diseases,
      diets,
      sounds,
      savePersonal: setPersonal,
      saveMedication: (values, id) => setMedications((l) => upsert(l, { values }, id)),
      saveDisease: (values, id) => setDiseases((l) => upsert(l, { values }, id)),
      saveDiet: (type, values, id) => setDiets((l) => upsert(l, { type, values }, id)),
      setSounds,
      reset: () => {
        setPersonal({});
        setMedications(sample.medications);
        setDiseases(sample.diseases);
        setDiets(sample.dietEntries);
        setSounds(true);
      },
    }),
    [personal, medications, diseases, diets, sounds],
  );
  return <StoreContext value={value}>{children}</StoreContext>;
}

export function useStore() {
  const store = use(StoreContext);
  if (!store) throw new Error('useStore must be used inside StoreProvider');
  return store;
}
