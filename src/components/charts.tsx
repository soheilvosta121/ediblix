import { useId } from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

const point = (c: number, r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [c + r * Math.cos(a), c + r * Math.sin(a)];
};

/** SVG arc path, clockwise from `from` to `to`, in degrees from 12 o'clock. */
export function arc(c: number, r: number, from: number, to: number) {
  const end = Math.min(to, from + 359.99);
  const [x1, y1] = point(c, r, from);
  const [x2, y2] = point(c, r, end);
  return `M${x1} ${y1}A${r} ${r} 0 ${end - from > 180 ? 1 : 0} 1 ${x2} ${y2}`;
}

type RingProps = {
  size: number;
  thickness: number;
  value: number; // 0 to 1
  color: string;
  track?: string;
  start?: number;
  round?: boolean;
};

export function Ring({ size, thickness, value, color, track, start = 0, round }: RingProps) {
  const c = size / 2;
  const r = c - thickness / 2;
  return (
    <Svg width={size} height={size}>
      {track ? <Circle cx={c} cy={c} r={r} stroke={track} strokeWidth={thickness} fill="none" /> : null}
      {value > 0 ? (
        <Path
          d={arc(c, r, start, start + 360 * Math.min(value, 1))}
          stroke={color}
          strokeWidth={thickness}
          strokeLinecap={round ? 'round' : 'butt'}
          fill="none"
        />
      ) : null}
    </Svg>
  );
}

/** Half-circle gauge that fills from its right-hand end, as drawn in the design. */
export function HalfGauge({ width, value, color }: { width: number; value: number; color: string }) {
  const c = width / 2;
  const r = c - 7.5;
  return (
    <Svg width={width} height={c}>
      <Path d={arc(c, r, -90, 90)} stroke="#EEEEEE" strokeWidth={15} fill="none" />
      <Path d={arc(c, r - 10, -90, 90)} stroke="#F6F6F6" strokeWidth={6} fill="none" />
      <Path d={arc(c, r, 90 - 180 * value, 90)} stroke={color} strokeWidth={15} fill="none" />
    </Svg>
  );
}

/** Smoothed line with a soft gradient beneath it. Values run from 0 to 1. */
export function Sparkline({ width, height, values, color }: { width: number; height: number; values: number[]; color: string }) {
  const id = `spark${useId().replace(/\W/g, '')}`;
  if (width <= 0 || values.length < 2) return null;
  const pad = 2;
  const pts = values.map((v, i) => [(i * width) / (values.length - 1), pad + (1 - v) * (height * 0.7 - pad)]);
  const line = pts.slice(1).reduce((d, [x, y], i) => {
    const [px, py] = pts[i];
    const mid = (px + x) / 2;
    return `${d}C${mid} ${py} ${mid} ${y} ${x} ${y}`;
  }, `M${pts[0][0]} ${pts[0][1]}`);
  return (
    <Svg width={width} height={height}>
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={0.25} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Path d={`${line}V${height}H0Z`} fill={`url(#${id})`} />
      <Path d={line} stroke={color} strokeWidth={2} fill="none" />
    </Svg>
  );
}
