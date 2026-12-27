import { router } from 'expo-router';

import { EntryList } from '@/components/EntryList';
import { diets as dietForms } from '@/data/forms';
import { useStore } from '@/data/store';

export default function Diets() {
  const { diets } = useStore();
  return (
    <EntryList
      title="Diets"
      icon="hearts"
      addLabel="Add diet"
      rows={diets.map((d) => ({
        id: d.id,
        title: dietForms[d.type].title,
        details: d.values.startDate ? [`Start Date: ${d.values.startDate}`] : [],
      }))}
      onAdd={() => router.navigate('/diets/new')}
      onOpen={(id) => {
        const diet = diets.find((d) => d.id === id);
        if (diet) router.navigate({ pathname: '/diets/[type]', params: { type: diet.type, id } });
      }}
    />
  );
}
