import type { SVGProps } from 'react'

export interface BellElectricIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// School bell: the push button is pressed in and held, one pulse of current runs along the wire from the
// button into the box, and the gong, drawn in a little on its mount, rattles in four hard strikes; each strike
// kicks the sound wave out and it is wiped and drawn again further out; the button pops back up and the
// ringing dies away.
const css = `
.la-bell-electric .la-bell-electric__button { transform-box: view-box; transform-origin: 18.518px 17.347px; }
.la-bell-electric .la-bell-electric__gong { transform-box: view-box; transform-origin: 9px 16px; }
.la-bell-electric:hover .la-bell-electric__button, .la-bell-electric.la-on .la-bell-electric__button { animation: la-bell-electric-press 1.15s both; }
.la-bell-electric:hover .la-bell-electric__wire, .la-bell-electric.la-on .la-bell-electric__wire { animation: la-bell-electric-current 1.15s both; }
.la-bell-electric:hover .la-bell-electric__gong, .la-bell-electric.la-on .la-bell-electric__gong { animation: la-bell-electric-ring 1.15s both; }
.la-bell-electric:hover .la-bell-electric__wave, .la-bell-electric.la-on .la-bell-electric__wave { animation: la-bell-electric-wave 1.15s both; }
@keyframes la-bell-electric-press {
  0% { transform: none; animation-timing-function: ease-out; }
  4% { transform: scale(1.06); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9% { transform: scale(.68); animation-timing-function: ease-out; }
  12%, 47% { transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: scale(1.15); animation-timing-function: ease-in-out; }
  61% { transform: scale(.95); animation-timing-function: ease-in-out; }
  68% { transform: scale(1.02); animation-timing-function: ease-in-out; }
  74%, 100% { transform: none; }
}
@keyframes la-bell-electric-current {
  0%, 10% { stroke-dasharray: 1.05 .9; stroke-dashoffset: 1.95; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  21%, 100% { stroke-dasharray: 1.05 .9; stroke-dashoffset: 0; }
}
@keyframes la-bell-electric-ring {
  0%, 21% { transform: none; animation-timing-function: ease-in-out; }
  25% { transform: rotate(12deg) scale(.93); animation-timing-function: ease-in-out; }
  32% { transform: rotate(-12deg) scale(.93); animation-timing-function: ease-in-out; }
  39% { transform: rotate(12deg) scale(.93); animation-timing-function: ease-in-out; }
  46% { transform: rotate(-12deg) scale(.93); animation-timing-function: ease-in-out; }
  53% { transform: rotate(5deg) scale(.97); animation-timing-function: ease-in-out; }
  59% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  64%, 100% { transform: none; }
}
@keyframes la-bell-electric-wave {
  0%, 22% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: translate(1.6px, -1.6px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  28.5% { transform: translate(2px, -2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: linear; }
  28.6% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { transform: translate(1.6px, -1.6px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  35.5% { transform: translate(2px, -2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: linear; }
  35.6% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39% { transform: translate(1.6px, -1.6px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  42.5% { transform: translate(2px, -2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: linear; }
  42.6% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46% { transform: translate(1.6px, -1.6px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-electric .la-bell-electric__button, .la-bell-electric .la-bell-electric__wire, .la-bell-electric .la-bell-electric__gong, .la-bell-electric .la-bell-electric__wave { animation: none !important; } }
`

export function BellElectricIcon({ size = 24, animate, className, ...props }: BellElectricIconProps) {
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
      className={`la-bell-electric${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-bell-electric__wire" pathLength={1} d="M18.518 17.347A7 7 0 0 1 14 19" />
      <path className="la-bell-electric__wave" pathLength={1} d="M18.8 4A11 11 0 0 1 20 9" />
      <g className="la-bell-electric__gong">
        <path d="M9 9h.01" />
        <circle cx="9" cy="9" r="7" />
      </g>
      <circle className="la-bell-electric__button" cx="20" cy="16" r="2" />
      <rect x="4" y="16" width="10" height="6" rx="2" />
    </svg>
  )
}

export default BellElectricIcon
