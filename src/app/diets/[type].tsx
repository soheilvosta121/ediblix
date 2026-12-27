import { Redirect, useLocalSearchParams } from 'expo-router';

import { Form } from '@/components/Form';
import { goBack } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { diets, type DietType } from '@/data/forms';
import { useStore } from '@/data/store';

export default function EditDiet() {
  const { type, id } = useLocalSearchParams<{ type: string; id?: string }>();
  const { diets: saved, saveDiet } = useStore();
  if (!Object.hasOwn(diets, type)) return <Redirect href="/diets" />;

  const dietType = type as DietType;
  const existing = saved.find((d) => d.id === id);
  return (
    <Screen title={diets[dietType].title}>
      <Form
        fields={diets[dietType].fields}
        initial={existing?.values}
        onSubmit={(values) => {
          saveDiet(dietType, values, existing?.id);
          goBack();
        }}
      />
    </Screen>
  );
}
