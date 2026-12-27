import { StyleSheet } from 'react-native';

import type { IconName } from './icons';
import { ListRow } from './ListRow';
import { Card, Screen } from './Screen';
import { Txt } from './Txt';

type Row = { id: string; title: string; details: string[] };
type Props = { title: string; icon: IconName; rows: Row[]; addLabel: string; onAdd: () => void; onOpen: (id: string) => void };

export function EntryList({ title, icon, rows, addLabel, onAdd, onOpen }: Props) {
  return (
    <Screen title={title} onAdd={onAdd} addLabel={addLabel}>
      <Card style={styles.card}>
        {rows.length === 0 ? <Txt style={styles.empty}>Nothing here yet. Tap + to add one.</Txt> : null}
        {rows.map((r) => (
          <ListRow key={r.id} icon={icon} title={r.title} details={r.details} height={70} onPress={() => onOpen(r.id)} />
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 760, gap: 12 },
  empty: { textAlign: 'center', marginTop: 40 },
});
