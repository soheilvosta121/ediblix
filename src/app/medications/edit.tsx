import { useLocalSearchParams } from 'expo-router';

import { Form } from '@/components/Form';
import { goBack } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { medicationFields } from '@/data/forms';
import { useStore } from '@/data/store';

/** Adds a medication, or edits the one named by `id`. */
export default function EditMedication() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { medications, saveMedication } = useStore();
  const existing = medications.find((m) => m.id === id);
  return (
    <Screen title={existing ? 'Edit Medication' : 'New Medications'}>
      <Form
        fields={medicationFields}
        initial={existing?.values}
        onSubmit={(values) => {
          saveMedication(values, existing?.id);
          goBack();
        }}
      />
    </Screen>
  );
}
