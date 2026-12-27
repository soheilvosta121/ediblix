import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Card, Screen } from '@/components/Screen';
import { statusStyle } from '@/components/status';
import { Txt } from '@/components/Txt';
import { interactions, type Interaction } from '@/data/sample';
import { colors } from '@/theme';

export default function Interactions() {
  return (
    <Screen title="Interactions List">
      <Card style={styles.card}>
        {interactions.map((i) => (
          <InteractionCard key={i.id} item={i} />
        ))}
      </Card>
    </Screen>
  );
}

function InteractionCard({ item }: { item: Interaction }) {
  const status = statusStyle[item.status];
  return (
    <Pressable
      onPress={() => router.navigate('/results')}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}. ${status.label}. ${item.reason}`}
      style={({ pressed }) => [styles.item, { borderBottomColor: status.color, opacity: pressed ? 0.7 : 1 }]}
    >
      <Icon name="network" size={21} />
      <View style={styles.flex}>
        <Txt weight="semibold" color={colors.ink}>
          {item.title}
        </Txt>
        <Txt size={12} color={colors.muted} style={styles.reason}>
          <Txt size={12} weight="semibold" color={colors.muted}>
            {'Reason:\n'}
          </Txt>
          {item.reason}
        </Txt>
        <View style={styles.nutrition}>
          {item.nutrition.map((n) => (
            <Txt key={n.label} size={10} color={colors.muted}>
              <Txt size={10} weight="semibold" color={colors.muted}>
                {n.label}:{' '}
              </Txt>
              {n.value}
            </Txt>
          ))}
        </View>
      </View>
      <View style={styles.side}>
        <Icon name={status.icon} />
        <View style={styles.chevron}>
          <Icon name="chevron" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { minHeight: 760, padding: 12, gap: 12 },
  item: { flexDirection: 'row', gap: 7, backgroundColor: '#F7F7F7', borderRadius: 4, borderBottomWidth: 1, paddingHorizontal: 8, paddingTop: 8, paddingBottom: 6 },
  reason: { marginTop: 8, lineHeight: 15 },
  nutrition: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, marginTop: 8 },
  side: { width: 20, alignItems: 'center' },
  chevron: { flex: 1, justifyContent: 'center' },
});
