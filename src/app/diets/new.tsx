import { router } from 'expo-router';

import { Form } from '@/components/Form';
import { Screen } from '@/components/Screen';
import { diets, dietTypes, newDietFields } from '@/data/forms';

/** Picking a diet type opens that diet's own form, so Save is only reached with no type chosen. */
export default function NewDiet() {
  return (
    <Screen title="New Diet">
      <Form
        fields={newDietFields}
        onChange={(key, value) => {
          const type = key === 'type' ? dietTypes.find((t) => diets[t].option === value) : undefined;
          if (!type) return false;
          router.replace({ pathname: '/diets/[type]', params: { type } });
          return true;
        }}
        onSubmit={() => {}}
      />
    </Screen>
  );
}
