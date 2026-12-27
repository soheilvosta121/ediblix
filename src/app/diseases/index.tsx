import { router } from 'expo-router';

import { EntryList } from '@/components/EntryList';
import { useStore } from '@/data/store';

export default function Diseases() {
  const { diseases } = useStore();
  return (
    <EntryList
      title="Diseases"
      icon="syringe"
      addLabel="Add disease"
      rows={diseases.map((m) => ({
        id: m.id,
        title: m.values.name,
        details: [m.values.severity && `Severity: ${m.values.severity}`, m.values.allergies && `Allergies: ${m.values.allergies}`].filter(Boolean),
      }))}
      onAdd={() => router.navigate('/diseases/edit')}
      onOpen={(id) => router.navigate({ pathname: '/diseases/edit', params: { id } })}
    />
  );
}
