import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { colors, useInsets } from '@/theme';

import { Icon } from './Icon';
import type { IconName } from './icons';
import { Txt } from './Txt';

type Mode = 'scan' | 'text' | 'voice';
const MODES: Record<Mode, { label: string; icon: IconName; path: '/scan' | '/food/text' | '/food/voice' }> = {
  scan: { label: 'Scan', icon: 'camera', path: '/scan' },
  text: { label: 'Text', icon: 'clipboard', path: '/food/text' },
  voice: { label: 'Voice', icon: 'mic', path: '/food/voice' },
};
/** Left, top and right slots of the fan. The active mode always sits on top. */
const SLOTS: Record<Mode, [Mode, Mode, Mode]> = {
  scan: ['text', 'scan', 'voice'],
  text: ['scan', 'text', 'voice'],
  voice: ['text', 'voice', 'scan'],
};

const FAN = 215;
const BAR = 122; // height above the home indicator, including the 38pt bump

type Props = {
  active?: 'home' | 'profile';
  /** Set on the food-entry screens, where the fan stays open on that mode. */
  mode?: Mode;
};

export function TabBar({ active, mode }: Props) {
  const { width } = useWindowDimensions();
  const { bottom } = useInsets();
  const [open, setOpen] = useState(mode !== undefined);
  const [scale] = useState(() => new Animated.Value(mode ? 1 : 0));
  const c = width / 2;

  useEffect(() => {
    Animated.timing(scale, { toValue: open ? 1 : 0, duration: 180, useNativeDriver: Platform.OS !== 'web' }).start();
  }, [open, scale]);

  const go = (next: Mode) => {
    if (next === mode) return;
    if (mode) {
      router.replace(MODES[next].path);
    } else {
      setOpen(false);
      router.navigate(MODES[next].path);
    }
  };

  const height = BAR + bottom;
  const bar = `M${c} 0C${c + 16.5} 0 ${c + 30.6} 10.23 ${c + 36.3} 24.69C${c + 39} 31.75 ${c + 45} 38 ${c + 52.6} 38H${width - 6}C${width - 3} 38 ${width} 40.7 ${width} 44V${height}H0V44C0 40.7 2.7 38 6 38H${c - 52.6}C${c - 45} 38 ${c - 39} 31.75 ${c - 36.3} 24.69C${c - 30.6} 10.23 ${c - 16.5} 0 ${c} 0Z`;
  const slots = SLOTS[mode ?? 'scan'];

  return (
    <>
      {open && !mode ? (
        <Pressable style={styles.scrim} onPress={() => setOpen(false)} accessibilityLabel="Close menu" />
      ) : null}
      <View style={[styles.wrap, { height: height + 70 }]} pointerEvents="box-none">
        <Svg width={width} height={height} style={styles.bar}>
          <Path d={bar} fill="white" />
        </Svg>

        <Animated.View
          pointerEvents={open ? 'auto' : 'none'}
          style={[styles.fan, { left: c - FAN / 2, opacity: scale, transform: [{ scale }] }]}
        >
          <Svg width={FAN} height={FAN} style={StyleSheet.absoluteFill}>
            <Path d="M0 107.5A107.5 107.5 0 0 1 215 107.5Z" fill="white" />
            <Path d="M107.5 107.5L53.75 14.4A107.5 107.5 0 0 1 161.25 14.4Z" fill="#F6F6F6" />
          </Svg>
          {slots.map((m, i) => (
            <Pressable
              key={m}
              onPress={() => go(m)}
              accessibilityRole="button"
              accessibilityLabel={MODES[m].label}
              accessibilityState={{ selected: i === 1 }}
              style={[styles.slot, i === 0 && styles.left, i === 1 && styles.top, i === 2 && styles.right]}
            >
              <Icon name={MODES[m].icon} color={i === 1 ? colors.primary : colors.navy} />
              <Txt size={12} color={i === 1 ? colors.primary : colors.navy}>
                {MODES[m].label}
              </Txt>
            </Pressable>
          ))}
        </Animated.View>

        <Tab
          label="Home"
          icon="home"
          active={active === 'home'}
          style={{ left: width * 0.218 - 35 }}
          onPress={() => (active === 'home' ? setOpen(false) : router.dismissTo('/home'))}
        />
        <Tab
          label="Profile"
          icon="user"
          active={active === 'profile'}
          style={{ left: width * 0.786 - 35 }}
          onPress={() => (active === 'profile' ? setOpen(false) : router.navigate('/profile'))}
        />

        <Pressable
          onPress={() => (mode ? router.dismissTo('/home') : setOpen((v) => !v))}
          accessibilityRole="button"
          accessibilityLabel={open ? 'Close food check menu' : 'Check a food'}
          style={[styles.fab, { left: c - 27.5 }]}
        >
          <Icon name="widget" />
        </Pressable>
      </View>
    </>
  );
}

type TabProps = { label: string; icon: IconName; active: boolean; style: { left: number }; onPress: () => void };

function Tab({ label, icon, active, style, onPress }: TabProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      style={[styles.tab, style]}
    >
      <Icon name={icon} color={active ? colors.tabActive : colors.navy} />
      {active || icon === 'home' ? (
        <Txt size={12} weight={active ? 'medium' : 'regular'} color={active ? colors.tabActive : colors.navy}>
          {label}
        </Txt>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.7)' },
  wrap: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  bar: { position: 'absolute', bottom: 0, left: 0 },
  tab: { position: 'absolute', top: 113, width: 70, height: 65, paddingTop: 8, alignItems: 'center', gap: 5 },
  fan: { position: 'absolute', top: 2, width: FAN, height: FAN },
  slot: { position: 'absolute', width: 56, height: 50, alignItems: 'center' },
  left: { left: 17, top: 54 },
  top: { left: 79.5, top: 14 },
  right: { right: 17, top: 54 },
  fab: {
    position: 'absolute',
    top: 81,
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 4px 6px rgba(36,107,253,0.6)',
  },
});
