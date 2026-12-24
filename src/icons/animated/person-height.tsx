import type { SVGProps } from 'react'

export interface PersonHeightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Measured: the marks run up the scale from the floor, and the top one reaches across to the head to take the reading, then slides back.
const css = `
.la-person-height .la-person-height__fx-reading { opacity: 0; }
.la-person-height:hover .la-person-height__tick-a, .la-person-height.la-on .la-person-height__tick-a { animation: la-person-height-tick-a 1.05s both; }
.la-person-height:hover .la-person-height__tick-b, .la-person-height.la-on .la-person-height__tick-b { animation: la-person-height-tick-b 1.05s both; }
.la-person-height:hover .la-person-height__tick-c, .la-person-height.la-on .la-person-height__tick-c { animation: la-person-height-tick-c 1.05s both; }
.la-person-height:hover .la-person-height__tick-d, .la-person-height.la-on .la-person-height__tick-d { animation: la-person-height-tick-d 1.05s both; }
.la-person-height:hover .la-person-height__tick-e, .la-person-height.la-on .la-person-height__tick-e { animation: la-person-height-tick-e 1.05s both; }
.la-person-height:hover .la-person-height__fx-reading, .la-person-height.la-on .la-person-height__fx-reading { animation: la-person-height-fx-reading 1.05s both; }
@keyframes la-person-height-tick-a {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  9.52% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.9% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  25.71% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.1%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-person-height-tick-b {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  7.14% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.52% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  19.62% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  32.86% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.24%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-person-height-tick-c {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.76% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17.14% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  17.24% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.38%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-person-height-tick-d {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.38% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.76% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.86% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  47.14% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.52%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-person-height-tick-e {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  12.38% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  12.48% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  54.29% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-person-height-fx-reading {
  0% { opacity: 0; stroke-dasharray: 0.46 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  65.71% { opacity: 1; stroke-dasharray: 0.46 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 85.71% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.05% { opacity: 1; stroke-dasharray: 0.46 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0.46 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-person-height .la-person-height__tick-a, .la-person-height .la-person-height__tick-b, .la-person-height .la-person-height__tick-c, .la-person-height .la-person-height__tick-d, .la-person-height .la-person-height__tick-e, .la-person-height .la-person-height__fx-reading { animation: none !important; } }
`

export function PersonHeightIcon({ size = 24, animate, className, ...props }: PersonHeightIconProps) {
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
      className={`la-person-height${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m11 21-.578-1.734A26.6 26.6 0 0 0 8 14a26.6 26.6 0 0 0-2.422 5.266L5 21" />
      <path d="M3 13s2.415-5 5-5 5 5 5 5" />
      <path d="M8 8v6" />
      <circle cx="8" cy="4" r="1" fill="currentColor" />
      <path className="la-person-height__tick-a" pathLength={1} d="M21 20h-4" />
      <path className="la-person-height__tick-b" pathLength={1} d="M21 16h-2" />
      <path className="la-person-height__tick-c" pathLength={1} d="M21 12h-4" />
      <path className="la-person-height__tick-d" pathLength={1} d="M21 8h-2" />
      <path className="la-person-height__tick-e" pathLength={1} d="M21 4h-4" />
      <path className="la-person-height__fx-reading" pathLength={1} d="M21 4h-8.6" />
    </svg>
  )
}

export default PersonHeightIcon
