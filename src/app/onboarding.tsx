import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState, type ComponentRef } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { Backdrop } from '@/components/Backdrop';
import { Txt } from '@/components/Txt';
import { onboarding } from '@/data/sample';
import { colors, useInsets } from '@/theme';

const done = () => router.replace('/login');

export default function Onboarding() {
  const { width, height } = useWindowDimensions();
  const { bottom } = useInsets();
  const [page, setPage] = useState(0);
  const pager = useRef<ComponentRef<typeof ScrollView>>(null);

  const next = () => {
    if (page === onboarding.length - 1) return done();
    pager.current?.scrollTo({ x: width * (page + 1), animated: true });
    setPage(page + 1);
  };

  return (
    <View style={styles.page}>
      <StatusBar style="dark" />
      <Backdrop />
      <ScrollView
        ref={pager}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
      >
        {onboarding.map((o) => (
          <View key={o.title} style={[styles.slide, { width, paddingTop: Math.max(40, height - 732) }]}>
            <Image source={o.image} style={styles.art} resizeMode="contain" />
            <Txt size={24} weight="bold" color={colors.ink} style={styles.title}>
              {o.title}
            </Txt>
            <Txt size={14} weight="body" color={colors.ink} style={styles.body}>
              {o.body}
            </Txt>
          </View>
        ))}
      </ScrollView>
      <View style={[styles.footer, { marginBottom: bottom + 48 }]}>
        <Pressable onPress={done} hitSlop={12} accessibilityRole="button">
          <Txt size={18} weight="body" color="#ABAAAB">
            Skip
          </Txt>
        </Pressable>
        <View style={styles.dots}>
          {onboarding.map((o, i) => (
            <View key={o.title} style={[styles.dot, i === page && { backgroundColor: colors.ink }]} />
          ))}
        </View>
        <Pressable onPress={next} hitSlop={12} accessibilityRole="button">
          <Txt size={18} weight="body" color={colors.ink}>
            Next
          </Txt>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: 'white' },
  slide: { alignItems: 'center' },
  art: { width: 294, height: 276 },
  title: { marginTop: 31, letterSpacing: -0.7 },
  body: { width: 295, marginTop: 24, lineHeight: 24, textAlign: 'center', opacity: 0.7 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 72 },
  dots: { flexDirection: 'row', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#D5D5D5' },
});
