import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { formatDate, monthGrid, parseDate } from '@/data/dates';
import { colors } from '@/theme';

import { Icon } from './Icon';
import { Txt } from './Txt';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function Calendar({ value, onSelect }: { value: string; onSelect: (value: string) => void }) {
  const selected = parseDate(value);
  const [month, setMonth] = useState(() => {
    const d = selected ?? new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const shift = (by: number) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + by, 1));

  return (
    <View style={styles.wrap}>
      <View style={styles.head}>
        <Txt size={16} weight="semibold">
          {MONTHS[month.getMonth()]} {month.getFullYear()}
        </Txt>
        <View style={styles.arrows}>
          <Pressable onPress={() => shift(-1)} hitSlop={10} accessibilityRole="button" accessibilityLabel="Previous month">
            <View style={styles.flip}>
              <Icon name="chevron" size={8} color={colors.primary} />
            </View>
          </Pressable>
          <Pressable onPress={() => shift(1)} hitSlop={10} accessibilityRole="button" accessibilityLabel="Next month">
            <Icon name="chevron" size={8} color={colors.primary} />
          </Pressable>
        </View>
      </View>
      <View style={styles.grid}>
        {DAYS.map((d) => (
          <View key={d} style={styles.cell}>
            <Txt size={11} color={colors.hint}>
              {d}
            </Txt>
          </View>
        ))}
        {monthGrid(month).map((d) => {
          const text = formatDate(d);
          const on = text === value;
          const inMonth = d.getMonth() === month.getMonth();
          return (
            <Pressable
              key={text}
              onPress={() => onSelect(text)}
              accessibilityRole="button"
              accessibilityLabel={text}
              accessibilityState={{ selected: on }}
              style={styles.cell}
            >
              <View style={[styles.day, on && styles.dayOn]}>
                <Txt size={13} weight="medium" color={on ? 'white' : inMonth ? colors.ink : '#BDBDBD'}>
                  {d.getDate()}
                </Txt>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 14 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 6, marginBottom: 8 },
  arrows: { flexDirection: 'row', gap: 24 },
  flip: { transform: [{ rotate: '180deg' }] },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: `${100 / 7}%`, height: 34, alignItems: 'center', justifyContent: 'center' },
  day: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  dayOn: { backgroundColor: colors.primary },
});
