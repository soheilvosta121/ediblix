import { Pressable, StyleSheet, View } from 'react-native';

import { colors } from '@/theme';

import { Icon } from './Icon';
import type { IconName } from './icons';
import { Txt } from './Txt';

type Props = { icon: IconName; title: string; details?: string[]; height?: number; onPress: () => void };

export function ListRow({ icon, title, details, height = 53, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={[title, ...(details ?? [])].join(', ')}
      style={({ pressed }) => [styles.row, { minHeight: height, opacity: pressed ? 0.7 : 1 }]}
    >
      <View style={styles.icon}>
        <Icon name={icon} size={32} />
      </View>
      <View style={styles.body}>
        <Txt numberOfLines={1}>{title}</Txt>
        {details ? (
          <View style={styles.details}>
            {details.map((d) => (
              <Txt key={d} size={10} color={colors.muted}>
                {d}
              </Txt>
            ))}
          </View>
        ) : null}
      </View>
      <Icon name="chevron" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingLeft: 11,
    paddingRight: 20,
    paddingVertical: 8,
  },
  icon: { width: 32, alignItems: 'center', marginRight: 8 },
  body: { flex: 1, gap: 4 },
  details: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 27 },
});
