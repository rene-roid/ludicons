import type { SVGProps } from 'react'

export interface CirclePersonArmsSpreadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// For everyone: the arms sink to the sides and the ring opens and runs down with them; then they sweep out and up past the
// shoulders, the ring runs up beside them and closes at the top, and the arms come down to rest, spread wide.
// The arms are one path, so each one swings as a copy of its own.
const css = `
.la-circle-person-arms-spread .la-circle-person-arms-spread__fx-arm-l, .la-circle-person-arms-spread .la-circle-person-arms-spread__fx-arm-r { opacity: 0; }
.la-circle-person-arms-spread .la-circle-person-arms-spread__fx-arm-l, .la-circle-person-arms-spread .la-circle-person-arms-spread__fx-arm-r { transform-box: view-box; transform-origin: 12px 11px; }
.la-circle-person-arms-spread .la-circle-person-arms-spread__ring { transform-box: view-box; transform-origin: 12px 12px; transform: rotate(90deg); }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__arms, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__arms { animation: la-circle-person-arms-spread-arms 0.95s both; }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__fx-arm-l, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__fx-arm-l { animation: la-circle-person-arms-spread-arm-l 0.95s both; }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__fx-arm-r, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__fx-arm-r { animation: la-circle-person-arms-spread-arm-r 0.95s both; }
.la-circle-person-arms-spread:hover .la-circle-person-arms-spread__ring, .la-circle-person-arms-spread.la-on .la-circle-person-arms-spread__ring { animation: la-circle-person-arms-spread-ring 0.95s both; }
@keyframes la-circle-person-arms-spread-arms {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  95.053%, 100% { opacity: 1; }
}
@keyframes la-circle-person-arms-spread-arm-l {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.158%, 29.474% { opacity: 1; transform: rotate(-42deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.211% { opacity: 1; transform: rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.947%, 71.579% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.737% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.263%, 100% { opacity: 0; transform: none; }
}
@keyframes la-circle-person-arms-spread-arm-r {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.158%, 29.474% { opacity: 1; transform: rotate(42deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.211% { opacity: 1; transform: rotate(-6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.947%, 71.579% { opacity: 1; transform: rotate(-26deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.737% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.263%, 100% { opacity: 0; transform: none; }
}
@keyframes la-circle-person-arms-spread-ring {
  0% { stroke-dasharray: 1 0; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.211% { stroke-dasharray: .42 .58; stroke-dashoffset: .21; animation-timing-function: linear; }
  29.474% { stroke-dasharray: .42 .58; stroke-dashoffset: .21; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.158% { stroke-dasharray: 1 0; stroke-dashoffset: .5; animation-timing-function: steps(1, end); }
  63.263%, 100% { stroke-dasharray: 1.05 1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-person-arms-spread .la-circle-person-arms-spread__arms, .la-circle-person-arms-spread .la-circle-person-arms-spread__fx-arm-l, .la-circle-person-arms-spread .la-circle-person-arms-spread__fx-arm-r, .la-circle-person-arms-spread .la-circle-person-arms-spread__ring { animation: none !important; } }
`

export function CirclePersonArmsSpreadIcon({ size = 24, animate, className, ...props }: CirclePersonArmsSpreadIconProps) {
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
      className={`la-circle-person-arms-spread${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-circle-person-arms-spread__ring" pathLength={1} cx="12" cy="12" r="10" />
      <circle cx="12" cy="7" r=".5" fill="currentColor" />
      <path className="la-circle-person-arms-spread__arms" d="M8 10s2 1 4 1 4-1 4-1" />
      <path className="la-circle-person-arms-spread__fx-arm-l" d="M8 10s2 1 4 1" />
      <path className="la-circle-person-arms-spread__fx-arm-r" d="M16 10s-2 1-4 1" />
      <path d="m9 17 3-3v-3" />
      <path d="m15 17-3-3" />
    </svg>
  )
}

export default CirclePersonArmsSpreadIcon
