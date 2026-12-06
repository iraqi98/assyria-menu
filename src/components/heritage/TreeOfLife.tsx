import type { SVGProps } from 'react';

/**
 * Original line drawing of the Assyrian sacred tree ("tree of life"): a banded trunk topped by a
 * palmette, inside an oval network of looping tendrils that end in small palmettes.
 */
export function TreeOfLife(props: SVGProps<SVGSVGElement>) {
  // small fan-shaped palmette at (x, y), pointing outward by `dir` (1 = right, -1 = left)
  const palmette = (x: number, y: number, dir: 1 | -1) =>
    `M${x} ${y} l${10 * dir} -6 M${x} ${y} l${12 * dir} 0 M${x} ${y} l${10 * dir} 6`;
  const tips: [number, number, 1 | -1][] = [
    [46, 70, -1], [34, 110, -1], [34, 150, -1], [46, 190, -1],
    [154, 70, 1], [166, 110, 1], [166, 150, 1], [154, 190, 1],
  ];
  return (
    <svg
      viewBox="0 0 200 260"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {/* trunk with three bands */}
      <path d="M96 236 V70 M104 236 V70" />
      <path d="M92 200 H108 M92 150 H108 M92 100 H108" />
      <path d="M92 196 H108 M92 146 H108 M92 96 H108" />
      {/* crowning palmette */}
      <path d="M100 70 Q100 40 100 24 M100 70 Q90 46 80 34 M100 70 Q110 46 120 34 M100 70 Q84 56 70 50 M100 70 Q116 56 130 50" />
      {/* oval network of tendrils */}
      <path d="M100 236 Q30 210 30 130 Q30 50 100 30 Q170 50 170 130 Q170 210 100 236" />
      <path d="M100 200 Q52 190 46 190 M100 150 Q60 150 34 150 M100 100 Q60 110 34 110 M100 100 Q70 80 46 70" />
      <path d="M100 200 Q148 190 154 190 M100 150 Q140 150 166 150 M100 100 Q140 110 166 110 M100 100 Q130 80 154 70" />
      {/* palmettes at the ends of the tendrils */}
      <path d={tips.map(([x, y, d]) => palmette(x, y, d)).join(' ')} />
      {/* base */}
      <path d="M78 240 H122 M84 246 H116" />
    </svg>
  );
}
