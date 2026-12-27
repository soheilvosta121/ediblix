import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, Image, Platform, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { goBack } from '@/components/Header';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { colors, GUTTER, useInsets } from '@/theme';

const FRAME = 312;

/** Shows the design's sample photo in place of a live camera. Tap anywhere to analyse it. */
export default function Scan() {
  const { top } = useInsets();
  const [sweep] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const native = Platform.OS !== 'web';
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(sweep, { toValue: 1, duration: 1800, useNativeDriver: native }),
        Animated.timing(sweep, { toValue: 0, duration: 1800, useNativeDriver: native }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [sweep]);

  return (
    <View style={styles.page}>
      <Image source={require('@assets/images/scan-sample.jpg')} style={styles.photo} resizeMode="cover" />
      <Pressable
        style={[StyleSheet.absoluteFill, styles.center]}
        onPress={() => router.replace({ pathname: '/analysis', params: { source: 'scan' } })}
        accessibilityRole="button"
        accessibilityLabel="Scan this food"
      >
        <View style={styles.frame}>
          <Animated.View
            style={[styles.sweep, { transform: [{ translateY: sweep.interpolate({ inputRange: [0, 1], outputRange: [0, FRAME - 120] }) }] }]}
          >
            <LinearGradient colors={['rgba(255,252,252,0.9)', 'rgba(170,147,147,0)']} style={StyleSheet.absoluteFill} />
          </Animated.View>
          {[styles.tl, styles.tr, styles.bl, styles.br].map((corner, i) => (
            <View key={i} style={[styles.corner, corner]} />
          ))}
        </View>
      </Pressable>
      <View style={[styles.bar, { top: top + 30 }]}>
        <Pressable onPress={goBack} hitSlop={10} accessibilityRole="button" accessibilityLabel="Close scanner">
          <Icon name="xCircle" />
        </Pressable>
        <Txt size={24} weight="medium" color={colors.ink}>
          Scanner
        </Txt>
      </View>
      <Txt size={12} color="white" style={styles.hint}>
        Tap to scan
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: 'black' },
  photo: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  center: { alignItems: 'center', justifyContent: 'center' },
  frame: { width: FRAME, height: FRAME, marginBottom: 100 },
  sweep: { position: 'absolute', left: 0, right: 0, top: 0, height: 120 },
  corner: { position: 'absolute', width: 78, height: 78, borderColor: 'white' },
  tl: { left: 0, top: 0, borderLeftWidth: 2, borderTopWidth: 2, borderTopLeftRadius: 30 },
  tr: { right: 0, top: 0, borderRightWidth: 2, borderTopWidth: 2, borderTopRightRadius: 30 },
  bl: { left: 0, bottom: 0, borderLeftWidth: 2, borderBottomWidth: 2, borderBottomLeftRadius: 30 },
  br: { right: 0, bottom: 0, borderRightWidth: 2, borderBottomWidth: 2, borderBottomRightRadius: 30 },
  bar: { position: 'absolute', left: GUTTER, right: GUTTER, height: 44, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.8)', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 4, paddingRight: 8 },
  hint: { position: 'absolute', bottom: 60, alignSelf: 'center' },
});
