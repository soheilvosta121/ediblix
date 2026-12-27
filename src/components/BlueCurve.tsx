import { useId } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, Ellipse, LinearGradient, Stop } from 'react-native-svg';

import { DESIGN_WIDTH } from '@/theme';

/** The curved blue backdrop at the top of most screens. `depth` is how far down it reaches. */
export function BlueCurve({ depth = 293 }: { depth?: number }) {
  const { width } = useWindowDimensions();
  // Several screens stay mounted at once, so each gradient needs its own id.
  const id = `curve${useId().replace(/\W/g, '')}`;
  const k = Math.max(1, width / DESIGN_WIDTH);
  const ry = (depth + 297) / 2;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width={width} height={depth}>
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#4894FE" />
            <Stop offset="1" stopColor="#246BFD" />
          </LinearGradient>
        </Defs>
        <Ellipse cx={width / 2 - 8} cy={depth - ry} rx={389.5 * k} ry={ry} fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}
