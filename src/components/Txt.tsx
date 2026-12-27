import { Text, type TextProps } from 'react-native';

import { colors, fonts } from '@/theme';

type Props = TextProps & {
  size?: number;
  color?: string;
  weight?: keyof typeof fonts;
};

export function Txt({ size = 14, color = colors.text, weight = 'regular', style, ...rest }: Props) {
  return <Text {...rest} style={[{ fontFamily: fonts[weight], fontSize: size, color }, style]} />;
}
