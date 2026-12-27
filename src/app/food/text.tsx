import { router } from 'expo-router';

import { Form } from '@/components/Form';
import { Screen } from '@/components/Screen';
import { TabBar } from '@/components/TabBar';
import { foodFields } from '@/data/forms';

export default function FoodText() {
  return (
    <Screen title="Tell Us About Your Food" bottomSpace={200} overlay={<TabBar mode="text" />}>
      <Form
        fields={foodFields}
        minHeight={0}
        submitLabel="Analyze Food"
        submitSize={20}
        onSubmit={() => router.navigate({ pathname: '/analysis', params: { source: 'text' } })}
      />
    </Screen>
  );
}
