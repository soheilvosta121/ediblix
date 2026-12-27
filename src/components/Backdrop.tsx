import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

const LINE = '#F1F4FF';

/** Faint outlined squares in the lower-left corner; the auth screens add circles at the top. */
export function Backdrop({ circles }: { circles?: boolean }) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.clip]}>
      <Svg width={210} height={290} style={styles.corner}>
        <Rect x={-230} y={11} width={372} height={372} stroke={LINE} strokeWidth={2} fill="none" />
        <Path d="M-60 -10L200 121L70 380" stroke={LINE} strokeWidth={2} fill="none" />
      </Svg>
      {circles ? (
        <Svg width={496} height={400} style={styles.top}>
          <Circle cx={248} cy={148} r={246} stroke="#F8F9FF" strokeWidth={3} fill="none" />
          <Circle cx={408} cy={32} r={317} fill="#F8F9FF" />
        </Svg>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  clip: { overflow: 'hidden' },
  corner: { position: 'absolute', left: 0, bottom: 0 },
  top: { position: 'absolute', left: 28, top: 0 },
});
