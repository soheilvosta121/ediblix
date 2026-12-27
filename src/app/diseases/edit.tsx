import { useLocalSearchParams } from 'expo-router';

import { Form } from '@/components/Form';
import { goBack } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { diseaseFields } from '@/data/forms';
import { useStore } from '@/data/store';

/** Adds a disease, or edits the one named by `id`. */
export default function EditDisease() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { diseases, saveDisease } = useStore();
  const existing = diseases.find((m) => m.id === id);
  return (
    <Screen title={existing ? 'Edit Disease' : 'New Diseases'}>
      <Form
        fields={diseaseFields}
        initial={existing?.values}
        onSubmit={(values) => {
          saveDisease(values, existing?.id);
          goBack();
        }}
      />
    </Screen>
  );
}
