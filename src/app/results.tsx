import { StyleSheet, View } from 'react-native';

import { Card, Screen } from '@/components/Screen';
import { Txt } from '@/components/Txt';
import { report } from '@/data/sample';
import { colors } from '@/theme';

export default function Results() {
  return (
    <Screen title="Analysis Results">
      <Card style={styles.card}>
        {report.map((s) => (
          <View key={s.title}>
            <Txt weight="semibold" style={styles.line}>
              {s.emoji} {s.title}
            </Txt>
            {s.lead ? <Txt style={styles.line}>{s.lead}</Txt> : null}
            {s.bullets.map((b) => (
              <View key={b} style={styles.bullet}>
                <Txt style={styles.line}>•</Txt>
                <Txt style={[styles.line, styles.flex]}>{b}</Txt>
              </View>
            ))}
          </View>
        ))}
        <Txt size={11} color={colors.hint}>
          Sample report. Not medical advice.
        </Txt>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { gap: 24 },
  line: { lineHeight: 24 },
  bullet: { flexDirection: 'row', gap: 10, paddingLeft: 8 },
});
