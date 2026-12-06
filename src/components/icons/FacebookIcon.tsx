import type { SVGProps } from 'react';

/** Facebook glyph (inline SVG, inherits currentColor). */
export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21.5v-7.6h2.56l.38-2.97H13.5V9.03c0-.86.24-1.45 1.47-1.45h1.57V4.92a21 21 0 0 0-2.29-.12c-2.27 0-3.82 1.38-3.82 3.93v2.2H7.87v2.97h2.56v7.6h3.07Z" />
    </svg>
  );
}
