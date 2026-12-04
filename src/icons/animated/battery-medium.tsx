import type { SVGProps } from 'react'

export interface BatteryMediumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Half charged, and straining: the two bars heave and a third bar pushes up into the empty slot, gets halfway,
// trembles and sinks back; a harder heave gets it almost to the top, it shakes with the effort, and drops
// back down again; the bars sag and the battery gives up with a sigh. Medium is all it has.
const css = `
.la-battery-medium__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-medium__bar-0, .la-battery-medium__bar-1 { transform-box: fill-box; transform-origin: 50% 100%; }
.la-battery-medium__fx-bar { opacity: 0; }
.la-battery-medium:hover .la-battery-medium__cell, .la-battery-medium.la-on .la-battery-medium__cell { animation: la-battery-medium-strain 1.3s both; }
.la-battery-medium:hover .la-battery-medium__bar-0, .la-battery-medium.la-on .la-battery-medium__bar-0 { animation: la-battery-medium-heave 1.3s both; }
.la-battery-medium:hover .la-battery-medium__bar-1, .la-battery-medium.la-on .la-battery-medium__bar-1 { animation: la-battery-medium-heave 1.3s 40ms both; }
.la-battery-medium:hover .la-battery-medium__fx-bar, .la-battery-medium.la-on .la-battery-medium__fx-bar { animation: la-battery-medium-try 1.3s both; }
@keyframes la-battery-medium-strain {
  0%, 22% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateX(-.4px); animation-timing-function: ease-in-out; }
  27% { transform: translateX(.4px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(-.3px); animation-timing-function: ease-in-out; }
  33% { transform: none; animation-timing-function: ease-in; }
  40% { transform: translateY(.5px); animation-timing-function: ease-in-out; }
  48%, 61% { transform: none; animation-timing-function: ease-in-out; }
  63% { transform: translateX(-.6px) rotate(-1deg); animation-timing-function: ease-in-out; }
  66% { transform: translateX(.6px) rotate(1deg); animation-timing-function: ease-in-out; }
  69% { transform: translateX(-.5px) rotate(-1deg); animation-timing-function: ease-in-out; }
  72% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { transform: translateY(1.2px); animation-timing-function: ease-in-out; }
  89% { transform: translateY(-.2px); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@keyframes la-battery-medium-heave {
  0% { transform: none; animation-timing-function: ease-in-out; }
  6% { transform: scaleY(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 30% { transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  40% { transform: none; animation-timing-function: ease-in-out; }
  46% { transform: scaleY(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 70% { transform: scaleY(1.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { transform: scaleY(.84); animation-timing-function: ease-in-out; }
  87% { transform: scaleY(1.04); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-battery-medium-try {
  0%, 6% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .52; animation-timing-function: ease-in-out; }
  25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .6; animation-timing-function: ease-in-out; }
  29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .5; animation-timing-function: ease-in-out; }
  32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .55; animation-timing-function: ease-in; }
  41% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  61% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .14; animation-timing-function: ease-in-out; }
  64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .24; animation-timing-function: ease-in-out; }
  67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .12; animation-timing-function: ease-in-out; }
  70% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-medium .la-battery-medium__cell, .la-battery-medium .la-battery-medium__bar-0, .la-battery-medium .la-battery-medium__bar-1, .la-battery-medium .la-battery-medium__fx-bar { animation: none !important; } }
`

export function BatteryMediumIcon({ size = 24, animate, className, ...props }: BatteryMediumIconProps) {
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
      className={`la-battery-medium${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-medium__cell">
        <path className="la-battery-medium__bar-1" d="M10 14v-4" />
        <path d="M22 14v-4" />
        <path className="la-battery-medium__bar-0" d="M6 14v-4" />
        <rect x="2" y="6" width="16" height="12" rx="2" />
        {/* the third bar it can never quite fill: only exists while it strains */}
        <path className="la-battery-medium__fx-bar" pathLength={1} d="M14 14v-4" />
      </g>
    </svg>
  )
}

export default BatteryMediumIcon
