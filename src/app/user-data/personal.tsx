import { Form } from '@/components/Form';
import { goBack } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { personalFields } from '@/data/forms';
import { useStore } from '@/data/store';

export default function PersonalInformation() {
  const { personal, savePersonal } = useStore();
  return (
    <Screen title="Personal Information">
      <Form
        fields={personalFields}
        initial={personal}
        onSubmit={(values) => {
          savePersonal(values);
          goBack();
        }}
      />
    </Screen>
  );
}
