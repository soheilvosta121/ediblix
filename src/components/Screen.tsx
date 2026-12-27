import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';

import { colors, GUTTER, softShadow, useInsets } from '@/theme';

import { BlueCurve } from './BlueCurve';
import { Header } from './Header';

type Props = {
  title: string;
  onBack?: () => void;
  onAdd?: () => void;
  addLabel?: string;
  /** Rendered over the page, outside the scroll area (e.g. the tab bar). */
  overlay?: ReactNode;
  bottomSpace?: number;
  children: ReactNode;
};

/** Blue curved header, back button and a scrolling body. */
export function Screen({ title, onBack, onAdd, addLabel, overlay, bottomSpace = 32, children }: Props) {
  const { bottom } = useInsets();
  return (
    <View style={styles.page}>
      <BlueCurve />
      <Header title={title} onBack={onBack} onAdd={onAdd} addLabel={addLabel} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={{ paddingHorizontal: GUTTER, paddingBottom: bottom + bottomSpace }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
      {overlay}
    </View>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  card: { backgroundColor: colors.card, borderRadius: 8, padding: 18, ...softShadow },
});
