import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { BlueCurve } from '@/components/BlueCurve';
import { Icon } from '@/components/Icon';
import { statusStyle } from '@/components/status';
import { Txt } from '@/components/Txt';
import { foodSteps, interactions, profileSteps, resultFor, type Source } from '@/data/sample';
import { colors, GUTTER, softShadow } from '@/theme';

/** Plays through the check steps, then shows the sample result for where the check started. */
export default function Analysis() {
  const params = useLocalSearchParams<{ source?: string }>();
  const source: Source = params.source && Object.hasOwn(resultFor, params.source) ? (params.source as Source) : 'scan';
  const steps = source === 'profile' ? profileSteps : foodSteps;
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (done > steps.length) return;
    const timer = setTimeout(() => setDone((n) => n + 1), 600);
    return () => clearTimeout(timer);
  }, [done, steps.length]);

  return (
    <View style={styles.page}>
      <BlueCurve />
      <View style={styles.scrim}>
        {done > steps.length ? <Result source={source} /> : <Progress steps={steps} done={done} />}
      </View>
    </View>
  );
}

function Progress({ steps, done }: { steps: string[]; done: number }) {
  return (
    <View style={styles.dialog} accessibilityLiveRegion="polite">
      <Txt size={18} weight="semibold" style={styles.title}>
        Analyzing
      </Txt>
      <View style={styles.steps}>
        {steps.map((s, i) => (
          <View key={s} style={styles.step} accessibilityLabel={`${s}, ${i < done ? 'done' : 'waiting'}`}>
            <Icon name={i < done ? 'stepDone' : 'stepTodo'} />
            <Txt style={styles.flex}>{s} ...</Txt>
          </View>
        ))}
      </View>
    </View>
  );
}

function Result({ source }: { source: Source }) {
  const result = interactions.find((i) => i.id === resultFor[source])!;
  const status = statusStyle[result.status];
  return (
    <View style={styles.dialog}>
      <Txt size={18} weight="semibold" style={styles.title}>
        Result
      </Txt>
      <View style={styles.watermark} pointerEvents="none">
        <Icon name={status.icon} size={192} />
      </View>
      <View style={styles.heading}>
        <Icon name="network" />
        <Txt weight="semibold" color={colors.ink} style={styles.flex}>
          {result.title}
        </Txt>
        <View accessible accessibilityLabel={status.label}>
          <Icon name={status.icon} />
        </View>
      </View>
      <View style={styles.body}>
        <Txt size={12} color="#2A2A2A">
          <Txt size={12} weight="semibold" color="#2A2A2A">
            {'Reason:\n'}
          </Txt>
          {result.reason}
        </Txt>
        <View>
          {result.nutrition.map((n) => (
            <Txt key={n.label} size={12} color="#2A2A2A">
              <Txt size={12} weight="semibold" color="#2A2A2A">
                {n.label}:{' '}
              </Txt>
              {n.value}
            </Txt>
          ))}
        </View>
        <Txt size={10} color={colors.hint}>
          Sample result, not medical advice.
        </Txt>
      </View>
      <View style={styles.actions}>
        <Action label="View Details" flex={182} onPress={() => router.replace('/results')} />
        <Action label="Done" flex={138} onPress={() => router.dismissTo('/home')} />
      </View>
    </View>
  );
}

function Action({ label, flex, onPress }: { label: string; flex: number; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.action, { flex, opacity: pressed ? 0.85 : 1 }]}>
      <Icon name="networkWhite" size={28} />
      <Txt size={16} weight="semibold" color="white" numberOfLines={1}>
        {label}
      </Txt>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scrim: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', paddingHorizontal: GUTTER },
  dialog: { backgroundColor: 'white', borderRadius: 8, padding: 30, ...softShadow },
  title: { textAlign: 'center' },
  steps: { gap: 11, marginTop: 28, marginBottom: 32 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  watermark: { position: 'absolute', top: 90, alignSelf: 'center', opacity: 0.11 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20 },
  body: { gap: 14, marginTop: 20, minHeight: 170 },
  actions: { flexDirection: 'row', gap: 14, marginTop: 22, marginHorizontal: -2 },
  action: { height: 56, borderRadius: 12, backgroundColor: colors.action, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 8 },
});
