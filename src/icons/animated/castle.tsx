import type { SVGProps } from 'react'

export interface CastleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A royal wedding: rockets hiss up from the walls and burst into fireworks over the castle, one to the left, one to
// the right and the biggest of all right above the tower (allowed out of the frame).
const css = `
.la-castle { overflow: visible; }
.la-castle .la-castle__fx-trail-a, .la-castle .la-castle__fx-trail-b, .la-castle .la-castle__fx-trail-c, .la-castle .la-castle__fx-boom-a, .la-castle .la-castle__fx-boom-b, .la-castle .la-castle__fx-boom-c { opacity: 0; }
.la-castle:hover .la-castle__fx-trail-a, .la-castle.la-on .la-castle__fx-trail-a { animation: la-castle-trail-a 1.3s both; }
.la-castle:hover .la-castle__fx-trail-b, .la-castle.la-on .la-castle__fx-trail-b { animation: la-castle-trail-b 1.3s both; }
.la-castle:hover .la-castle__fx-trail-c, .la-castle.la-on .la-castle__fx-trail-c { animation: la-castle-trail-c 1.3s both; }
.la-castle:hover .la-castle__fx-boom-a, .la-castle.la-on .la-castle__fx-boom-a { animation: la-castle-boom-a 1.3s both; }
.la-castle:hover .la-castle__fx-boom-b, .la-castle.la-on .la-castle__fx-boom-b { animation: la-castle-boom-b 1.3s both; }
.la-castle:hover .la-castle__fx-boom-c, .la-castle.la-on .la-castle__fx-boom-c { animation: la-castle-boom-c 1.3s both; }
.la-castle:hover .la-castle__fx-boom-a-ray, .la-castle.la-on .la-castle__fx-boom-a-ray { animation: la-castle-boom-a-ray 1.3s both; }
.la-castle:hover .la-castle__fx-boom-b-ray, .la-castle.la-on .la-castle__fx-boom-b-ray { animation: la-castle-boom-b-ray 1.3s both; }
.la-castle:hover .la-castle__fx-boom-c-ray, .la-castle.la-on .la-castle__fx-boom-c-ray { animation: la-castle-boom-c-ray 1.3s both; }
@keyframes la-castle-trail-a {
  0% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  14.62% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: -.65; animation-timing-function: steps(1, end); }
  14.77%, 100% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: -.65; }
}
@keyframes la-castle-trail-b {
  0% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  31.54% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: -.65; animation-timing-function: steps(1, end); }
  31.69%, 100% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: -.65; }
}
@keyframes la-castle-trail-c {
  0% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.92% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  48.46% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: -.65; animation-timing-function: steps(1, end); }
  48.62%, 100% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: -.65; }
}
@keyframes la-castle-boom-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.62% { opacity: 1; animation-timing-function: steps(1, end); }
  47.85%, 100% { opacity: 0; }
}
@keyframes la-castle-boom-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.54% { opacity: 1; animation-timing-function: steps(1, end); }
  64.77%, 100% { opacity: 0; }
}
@keyframes la-castle-boom-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  49.23% { opacity: 1; animation-timing-function: steps(1, end); }
  82.46%, 100% { opacity: 0; }
}
@keyframes la-castle-boom-a-ray {
  0%, 14.62% { stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  40% { stroke-dasharray: .34 3; stroke-dashoffset: -.66; animation-timing-function: ease-in; }
  47.69%, 100% { stroke-dasharray: .12 3; stroke-dashoffset: -.88; }
}
@keyframes la-castle-boom-b-ray {
  0%, 31.54% { stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  56.92% { stroke-dasharray: .34 3; stroke-dashoffset: -.66; animation-timing-function: ease-in; }
  64.62%, 100% { stroke-dasharray: .12 3; stroke-dashoffset: -.88; }
}
@keyframes la-castle-boom-c-ray {
  0%, 49.23% { stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  74.62% { stroke-dasharray: .34 3; stroke-dashoffset: -.66; animation-timing-function: ease-in; }
  82.31%, 100% { stroke-dasharray: .12 3; stroke-dashoffset: -.88; }
}
@media (prefers-reduced-motion: reduce) { .la-castle .la-castle__fx-trail-a, .la-castle .la-castle__fx-trail-b, .la-castle .la-castle__fx-trail-c, .la-castle .la-castle__fx-boom-a, .la-castle .la-castle__fx-boom-b, .la-castle .la-castle__fx-boom-c, .la-castle .la-castle__fx-boom-a-ray, .la-castle .la-castle__fx-boom-b-ray, .la-castle .la-castle__fx-boom-c-ray { animation: none !important; } }
`

export function CastleIcon({ size = 24, animate, className, ...props }: CastleIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-castle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 5V3" />
      <path d="M14 5V3" />
      <path d="M15 21v-3a3 3 0 0 0-6 0v3" />
      <path d="M18 3v8" />
      <path d="M18 5H6" />
      <path d="M22 11H2" />
      <path d="M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9" />
      <path d="M6 3v8" />
      <path className="la-castle__fx-trail-a" pathLength={1} d="M2.3 6.4V.6" />
      <path className="la-castle__fx-trail-b" pathLength={1} d="M21.7 6.4V.6" />
      <path className="la-castle__fx-trail-c" pathLength={1} d="M12 1.2V-3.6" />
      <g className="la-castle__fx-boom-a" strokeWidth="1.7">
        <path className="la-castle__fx-boom-a-ray" pathLength={1} d="M1.83 1.54L4.7 2.73" />
        <path className="la-castle__fx-boom-a-ray" pathLength={1} d="M1.34 2.03L2.53 4.9" />
        <path className="la-castle__fx-boom-a-ray" pathLength={1} d="M0.66 2.03L-0.53 4.9" />
        <path className="la-castle__fx-boom-a-ray" pathLength={1} d="M0.17 1.54L-2.7 2.73" />
        <path className="la-castle__fx-boom-a-ray" pathLength={1} d="M0.17 0.86L-2.7 -0.33" />
        <path className="la-castle__fx-boom-a-ray" pathLength={1} d="M0.66 0.37L-0.53 -2.5" />
        <path className="la-castle__fx-boom-a-ray" pathLength={1} d="M1.34 0.37L2.53 -2.5" />
        <path className="la-castle__fx-boom-a-ray" pathLength={1} d="M1.83 0.86L4.7 -0.33" />
      </g>
      <g className="la-castle__fx-boom-b" strokeWidth="1.7">
        <path className="la-castle__fx-boom-b-ray" pathLength={1} d="M23.83 1.54L26.7 2.73" />
        <path className="la-castle__fx-boom-b-ray" pathLength={1} d="M23.34 2.03L24.53 4.9" />
        <path className="la-castle__fx-boom-b-ray" pathLength={1} d="M22.66 2.03L21.47 4.9" />
        <path className="la-castle__fx-boom-b-ray" pathLength={1} d="M22.17 1.54L19.3 2.73" />
        <path className="la-castle__fx-boom-b-ray" pathLength={1} d="M22.17 0.86L19.3 -0.33" />
        <path className="la-castle__fx-boom-b-ray" pathLength={1} d="M22.66 0.37L21.47 -2.5" />
        <path className="la-castle__fx-boom-b-ray" pathLength={1} d="M23.34 0.37L24.53 -2.5" />
        <path className="la-castle__fx-boom-b-ray" pathLength={1} d="M23.83 0.86L26.7 -0.33" />
      </g>
      <g className="la-castle__fx-boom-c" strokeWidth="1.7">
        <path className="la-castle__fx-boom-c-ray" pathLength={1} d="M12.83 -2.86L15.97 -1.55" />
        <path className="la-castle__fx-boom-c-ray" pathLength={1} d="M12.34 -2.37L13.65 0.77" />
        <path className="la-castle__fx-boom-c-ray" pathLength={1} d="M11.66 -2.37L10.35 0.77" />
        <path className="la-castle__fx-boom-c-ray" pathLength={1} d="M11.17 -2.86L8.03 -1.55" />
        <path className="la-castle__fx-boom-c-ray" pathLength={1} d="M11.17 -3.54L8.03 -4.85" />
        <path className="la-castle__fx-boom-c-ray" pathLength={1} d="M11.66 -4.03L10.35 -7.17" />
        <path className="la-castle__fx-boom-c-ray" pathLength={1} d="M12.34 -4.03L13.65 -7.17" />
        <path className="la-castle__fx-boom-c-ray" pathLength={1} d="M12.83 -3.54L15.97 -4.85" />
      </g>
    </svg>
  )
}

export default CastleIcon
