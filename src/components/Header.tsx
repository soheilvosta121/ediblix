import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { useInsets } from '@/theme';

import { Icon } from './Icon';
import { Txt } from './Txt';

type Props = { title: string; onBack?: () => void; onAdd?: () => void; addLabel?: string };

export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/home');
}

export function Header({ title, onBack = goBack, onAdd, addLabel }: Props) {
  const { top } = useInsets();
  return (
    <View style={[styles.row, { marginTop: top + 34 }]}>
      <Pressable onPress={onBack} hitSlop={12} accessibilityRole="button" accessibilityLabel="Back">
        <Icon name="caretLeft" />
      </Pressable>
      <Txt size={18} weight="medium" color="white" numberOfLines={1} style={styles.title}>
        {title}
      </Txt>
      <View style={styles.side}>
        {onAdd ? (
          <Pressable onPress={onAdd} hitSlop={12} accessibilityRole="button" accessibilityLabel={addLabel ?? 'Add'}>
            <Icon name="plus" />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', height: 40, marginHorizontal: 24, marginBottom: 19 },
  title: { flex: 1, textAlign: 'center' },
  side: { width: 32, alignItems: 'flex-end' },
});
