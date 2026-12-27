import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { BlueCurve } from '@/components/BlueCurve';
import { HalfGauge, Ring, Sparkline } from '@/components/charts';
import { Icon } from '@/components/Icon';
import { TabBar } from '@/components/TabBar';
import { Txt } from '@/components/Txt';
import { dashboard as d, user } from '@/data/sample';
import { useStore } from '@/data/store';
import { colors, GUTTER, softShadow, useInsets } from '@/theme';

export default function Home() {
  const { top, bottom } = useInsets();
  return (
    <View style={styles.page}>
      <BlueCurve />
      <ScrollView
        contentContainerStyle={{ paddingTop: top + 8, paddingHorizontal: GUTTER, paddingBottom: bottom + 104, gap: 12 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.greeting}>
          <Txt size={20} weight="bold" color="white">
            Hi {user.firstName}
          </Txt>
          <Pressable onPress={() => router.navigate('/profile')} accessibilityRole="button" accessibilityLabel="Profile">
            <Avatar />
          </Pressable>
        </View>
        <History />
        <Activity />
        <Reminder />
      </ScrollView>
      <TabBar active="home" />
    </View>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.panel}>
      <Txt size={16} color={colors.cardTitle}>
        {title}
      </Txt>
      {children}
    </View>
  );
}

function History() {
  const [width, setWidth] = useState(0);
  return (
    <Panel title="History">
      <View style={styles.progress}>
        <View style={styles.donut}>
          <Ring size={90} thickness={15} value={d.symptomsLogged / d.days} color={colors.pink} />
          <View style={styles.donutInner}>
            <Ring size={60} thickness={15} value={d.medsTaken / d.days} color={colors.purple} />
          </View>
        </View>
        <View style={styles.legend}>
          <Txt size={10} weight="medium" color={colors.textMain}>
            {d.medsTaken}/{d.days}
          </Txt>
          <Icon name="pills" size={20} color={colors.purple} />
          <Txt size={10} weight="medium" color={colors.textMain} style={styles.legendGap}>
            {d.symptomsLogged}/{d.days}
          </Txt>
          <Icon name="penSquare" />
        </View>
      </View>
      <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)} style={styles.spark}>
        <Sparkline width={width} height={58} values={d.trend} color={colors.purple} />
      </View>
    </Panel>
  );
}

function Activity() {
  const narrow = useWindowDimensions().width < 410;
  return (
    <Panel title="Activity">
      <View style={styles.activity}>
        <View style={[styles.steps, narrow && { marginLeft: 0 }]}>
          <Ring size={106} thickness={6} value={d.steps / d.stepGoal} color={colors.primary} track="#DFE8DF" start={-45} round />
          <View style={[StyleSheet.absoluteFill, styles.centered]}>
            <Icon name="running" />
            <Txt size={18} weight="bold" color={colors.cardTitle} style={styles.tight}>
              {d.steps}
            </Txt>
            <Txt size={10} weight="bold" color={colors.cardTitle}>
              STEPS
            </Txt>
          </View>
        </View>
        <View style={[styles.energy, narrow && { marginRight: 0 }]}>
          <HalfGauge width={166} value={d.kcalShare} color={colors.warn} />
          <View style={styles.kcal}>
            <Txt size={18} weight="bold" color={colors.cardTitle} style={styles.tight}>
              {d.kcal}
            </Txt>
            <Txt size={10} weight="bold" color={colors.cardTitle}>
              KCAL
            </Txt>
          </View>
          <View style={styles.macros}>
            {d.macros.map((m) => (
              <View key={m.label} style={[styles.macro, narrow && { width: 56 }]}>
                <View>
                  <Ring size={40} thickness={2} value={m.value / 100} color={colors.warn} track="#EEEEEE" />
                  <View style={[StyleSheet.absoluteFill, styles.centered]}>
                    <Txt size={10} color={colors.cardTitle}>
                      {m.value}%
                    </Txt>
                  </View>
                </View>
                <Txt size={8} color={colors.cardTitle} numberOfLines={1}>
                  {m.label}
                </Txt>
              </View>
            ))}
          </View>
        </View>
      </View>
    </Panel>
  );
}

function Reminder() {
  const { medications } = useStore();
  const [hidden, setHidden] = useState(false);
  const { times, medicationId, detail } = d.reminder;
  const name = medications.find((m) => m.id === medicationId)?.values.name ?? '';
  return (
    <Panel title="Reminder">
      <View style={styles.week}>
        {d.week.map((w) => (
          <View key={w.day} style={styles.day} accessibilityLabel={`${w.day}, ${w.taken ? 'taken' : 'not taken'}`}>
            <Icon name="pills" color={w.taken ? undefined : '#D9D9D9'} />
            <Txt size={18} color={colors.textMain} style={styles.dayText}>
              {w.day}
            </Txt>
          </View>
        ))}
      </View>
      <View style={styles.reminderRow}>
        <View style={styles.flex}>
          <View style={styles.bell}>
            <Icon name="bell" />
            <Txt size={10} color={colors.textMain}>
              Reminders
            </Txt>
          </View>
          <Txt size={18} weight="semibold" color={colors.textMain}>
            {times}
          </Txt>
        </View>
        <Square
          label="Edit medication"
          onPress={() => router.navigate({ pathname: '/medications/edit', params: { id: medicationId } })}
        >
          <Icon name="pencil" />
        </Square>
      </View>
      <View style={styles.reminderRow}>
        <View style={styles.flex}>
          <Txt size={14} weight="semibold" color={colors.textMain}>
            {hidden ? '••••••' : name}
          </Txt>
          <Txt size={10} color={colors.textMain} numberOfLines={1}>
            {hidden ? 'Medication hidden' : detail}
          </Txt>
        </View>
        <Square label={hidden ? 'Show medication' : 'Hide medication'} onPress={() => setHidden((v) => !v)}>
          <Icon name="eyeOff" color={hidden ? colors.cardTitle : undefined} />
        </Square>
      </View>
    </Panel>
  );
}

function Square({ label, onPress, children }: { label: string; onPress: () => void; children: ReactNode }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={styles.square}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  tight: { lineHeight: 22 },
  centered: { alignItems: 'center', justifyContent: 'center' },
  greeting: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  panel: { backgroundColor: 'white', borderRadius: 10, padding: 12, ...softShadow },
  progress: { flexDirection: 'row', justifyContent: 'flex-end', height: 88, gap: 25, marginTop: -4 },
  donut: { width: 90, height: 90 },
  donutInner: { position: 'absolute', left: 15, top: 15 },
  legend: { alignItems: 'center' },
  legendGap: { marginTop: 8 },
  spark: { height: 58, marginTop: 14, marginHorizontal: 4 },
  activity: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -10, paddingBottom: 4 },
  steps: { width: 106, height: 106, marginLeft: 20, marginTop: 34 },
  energy: { alignItems: 'center', marginRight: 6 },
  kcal: { position: 'absolute', top: 42, alignItems: 'center' },
  macros: { flexDirection: 'row', marginTop: 20 },
  macro: { width: 66, alignItems: 'center', gap: 4 },
  week: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  day: { alignItems: 'center', gap: 6 },
  dayText: { letterSpacing: -0.9 },
  reminderRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  bell: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  square: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 1px 3px #DADADA',
  },
});
