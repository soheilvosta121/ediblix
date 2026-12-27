import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export function Avatar({ size = 56 }: { size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: 'white' }}>
      <Svg width={size} height={size} viewBox="0 0 56 56" fill="none">
        <Path
          d="M63.27 -1.65L18.8 3.81C12.66 4.57 8.3 10.15 9.05 16.29L14.51 60.76C15.26 66.9 20.85 71.26 26.99 70.51L71.46 65.05C77.6 64.3 81.96 58.71 81.21 52.57L75.75 8.1C75 1.96 69.41 -2.4 63.27 -1.65Z"
          fill="#FEB052"
        />
        <Path d="M29.03 31.35C32.22 32.74 35.32 32.58 38.35 30.86" stroke="white" strokeWidth={2.22} strokeLinecap="round" />
        <Path
          d="M24.66 22.23C24.61 21.37 24.05 20.71 23.41 20.74C22.77 20.77 22.28 21.5 22.33 22.35C22.37 23.21 22.93 23.88 23.57 23.85C24.22 23.81 24.7 23.09 24.66 22.23Z"
          fill="white"
        />
        <Path
          d="M43.3 21.25C43.25 20.4 42.69 19.73 42.05 19.76C41.41 19.8 40.92 20.52 40.97 21.38C41.01 22.24 41.57 22.9 42.21 22.87C42.86 22.84 43.34 22.11 43.3 21.25Z"
          fill="white"
        />
      </Svg>
    </View>
  );
}
