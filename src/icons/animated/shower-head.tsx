import type { SVGProps } from 'react'

export interface ShowerHeadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turning the shower on: the drops hanging under the head stretch into streaks and the water pours out of every hole
// at full pressure, then the tap closes and the last drops slow down and hang there again.
const css = `
.la-shower-head .la-shower-head__fx-jet-a { opacity: 0; }
.la-shower-head .la-shower-head__fx-jet-b { opacity: 0; }
.la-shower-head:hover .la-shower-head__drops, .la-shower-head.la-on .la-shower-head__drops { animation: la-shower-head-drops 1.1s both; }
.la-shower-head:hover .la-shower-head__fx-jet-a, .la-shower-head.la-on .la-shower-head__fx-jet-a { animation: la-shower-head-jet-a 1.1s both; }
.la-shower-head:hover .la-shower-head__fx-jet-b, .la-shower-head.la-on .la-shower-head__fx-jet-b { animation: la-shower-head-jet-b 1.1s both; }
@keyframes la-shower-head-drops {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  94.17% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-shower-head-jet-a {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: 0.01 7.06; stroke-dashoffset: -1.84; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-width: 2; stroke-dasharray: 0.01 7.06; stroke-dashoffset: -1.84; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.33% { opacity: 1; stroke-width: 1.6; stroke-dasharray: 3.5 3.57; stroke-dashoffset: -6.08; animation-timing-function: linear; }
  71.67% { opacity: 1; stroke-width: 1.6; stroke-dasharray: 3.5 3.57; stroke-dashoffset: -31.54; animation-timing-function: cubic-bezier(.3, .55, .55, 1); }
  94.17% { opacity: 1; stroke-width: 2; stroke-dasharray: 0.01 7.06; stroke-dashoffset: -37.19; animation-timing-function: steps(1, end); }
  94.25% { opacity: 0; stroke-width: 2; stroke-dasharray: 0.01 7.06; stroke-dashoffset: -37.19; }
  100% { opacity: 0; stroke-width: 2; stroke-dasharray: 0.01 7.06; stroke-dashoffset: -37.19; }
}
@keyframes la-shower-head-jet-b {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: 0.01 7.06; stroke-dashoffset: -5.37; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-width: 2; stroke-dasharray: 0.01 7.06; stroke-dashoffset: -5.37; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.33% { opacity: 1; stroke-width: 1.6; stroke-dasharray: 3.5 3.57; stroke-dashoffset: -9.62; animation-timing-function: linear; }
  71.67% { opacity: 1; stroke-width: 1.6; stroke-dasharray: 3.5 3.57; stroke-dashoffset: -35.07; animation-timing-function: cubic-bezier(.3, .55, .55, 1); }
  94.17% { opacity: 1; stroke-width: 2; stroke-dasharray: 0.01 7.06; stroke-dashoffset: -40.73; animation-timing-function: steps(1, end); }
  94.25% { opacity: 0; stroke-width: 2; stroke-dasharray: 0.01 7.06; stroke-dashoffset: -40.73; }
  100% { opacity: 0; stroke-width: 2; stroke-dasharray: 0.01 7.06; stroke-dashoffset: -40.73; }
}
@media (prefers-reduced-motion: reduce) { .la-shower-head .la-shower-head__drops, .la-shower-head .la-shower-head__fx-jet-a, .la-shower-head .la-shower-head__fx-jet-b { animation: none !important; } }
`

export function ShowerHeadIcon({ size = 24, animate, className, ...props }: ShowerHeadIconProps) {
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
      className={`la-shower-head${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m4 4 2.5 2.5" />
      <path d="M13.5 6.5a4.95 4.95 0 0 0-7 7" />
      <path d="M15 5 5 15" />
      <g className="la-shower-head__drops">
        <path d="M14 17v.01" />
        <path d="M10 16v.01" />
        <path d="M13 13v.01" />
        <path d="M16 10v.01" />
        <path d="M11 20v.01" />
        <path d="M17 14v.01" />
        <path d="M20 11v.01" />
      </g>
      {/* the running water: one column per hole, in the same rows as the drops */}
      <path className="la-shower-head__fx-jet-a" d="M11.7 11.7 18.25 18.25" />
      <path className="la-shower-head__fx-jet-a" d="M8.7 14.7 15.25 21.25" />
      <path className="la-shower-head__fx-jet-a" d="M14.7 8.7 21.25 15.25" />
      <path className="la-shower-head__fx-jet-b" d="M10.2 13.2 18.5 21.5" />
      <path className="la-shower-head__fx-jet-b" d="M13.2 10.2 21.5 18.5" />
      <path className="la-shower-head__fx-jet-b" d="M7.2 16.2 13 22" />
      <path className="la-shower-head__fx-jet-b" d="M16.2 7.2 22 13" />
    </svg>
  )
}

export default ShowerHeadIcon
