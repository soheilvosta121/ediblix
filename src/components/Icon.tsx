import Svg, { Path } from 'react-native-svg';

import { icons, type IconArt, type IconName } from './icons';

type Props = {
  name: IconName;
  /** Rendered width; height follows the artwork's proportions. */
  size?: number;
  /** Recolours every path of a single-colour icon. */
  color?: string;
};

export function Icon({ name, size, color }: Props) {
  const art: IconArt = icons[name];
  const width = size ?? art.w;
  return (
    <Svg width={width} height={(width * art.h) / art.w} viewBox={`0 0 ${art.w} ${art.h}`} fill="none">
      {art.paths.map((p, i) => (
        <Path
          key={i}
          d={p.d}
          fill={p.fill ? (color ?? p.fill) : 'none'}
          fillRule={p.evenOdd ? 'evenodd' : 'nonzero'}
          stroke={p.stroke ? (color ?? p.stroke) : undefined}
          strokeWidth={p.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={p.opacity}
        />
      ))}
    </Svg>
  );
}
