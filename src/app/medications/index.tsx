import { router } from 'expo-router';

import { EntryList } from '@/components/EntryList';
import { useStore } from '@/data/store';

export default function Medications() {
  const { medications } = useStore();
  return (
    <EntryList
      title="Medications"
      icon="stethoscope"
      addLabel="Add medication"
      rows={medications.map((m) => ({
        id: m.id,
        title: m.values.name,
        details: [m.values.dose && `Dose: ${m.values.dose}`, m.values.frequency && `Frequency: ${m.values.frequency}`].filter(Boolean),
      }))}
      onAdd={() => router.navigate('/medications/edit')}
      onOpen={(id) => router.navigate({ pathname: '/medications/edit', params: { id } })}
    />
  );
}
