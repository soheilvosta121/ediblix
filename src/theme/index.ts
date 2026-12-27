import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/** Design tokens taken from the Ediblix Figma file. */
export const colors = {
  primary: '#246BFD',
  primaryLight: '#4894FE',
  action: '#2F77FD',
  tabActive: '#386BF6',
  navy: '#3E436D',
  link: '#1F41BB',
  background: '#F3F3F3',
  card: '#FFFFFF',
  field: '#F8F8F8',
  input: '#F1F4FF',
  text: '#000000',
  ink: '#2D2B2E',
  textMain: '#003F5F',
  label: '#626262',
  hint: '#9A9A9A',
  muted: '#676767',
  cardTitle: '#9CA5B2',
  error: '#D8514B',
  ok: '#34C800',
  warn: '#FEB052',
  block: '#F13737',
  toggle: '#31C859',
  purple: '#4C3BB2',
  pink: '#F273B2',
};

export const fonts = {
  light: 'Poppins_300Light',
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semibold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
  body: 'DMSans_400Regular',
};

export const GUTTER = 24;
/** The design is drawn on a 440pt wide frame. */
export const DESIGN_WIDTH = 440;

export const softShadow = { boxShadow: '0px 4px 11px rgba(0,0,0,0.05)' } as const;
export const buttonShadow = { boxShadow: '0px 10px 20px #CBD6FF' } as const;

/** Safe-area insets, with phone-like values when previewing in a browser. */
export function useInsets() {
  const insets = useSafeAreaInsets();
  return Platform.OS === 'web' ? { top: 47, bottom: 20 } : { top: insets.top, bottom: insets.bottom };
}
