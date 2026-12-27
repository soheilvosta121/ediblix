import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { buttonShadow, colors } from '@/theme';

import { Txt } from './Txt';

type Props = {
  label: string;
  onPress: () => void;
  height?: number;
  textSize?: number;
  weight?: 'semibold' | 'bold';
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, height = 47, textSize = 14, weight = 'bold', style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, { height, opacity: pressed ? 0.85 : 1 }, style]}
    >
      <Txt size={textSize} weight={weight} color="white">
        {label}
      </Txt>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    ...buttonShadow,
  },
});
