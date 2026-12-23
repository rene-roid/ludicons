import type { SVGProps } from 'react'

export interface HeartPulseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the monitor: a blank sweeps across the heart trace from left to right with the new beat drawn right behind it, and
// as the spike comes up the heart beats, lub-dub.
const css = `
.la-heart-pulse .la-heart-pulse__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-pulse:hover .la-heart-pulse__heart, .la-heart-pulse.la-on .la-heart-pulse__heart { animation: la-heart-pulse-beat 1.1s both; }
.la-heart-pulse:hover .la-heart-pulse__trace, .la-heart-pulse.la-on .la-heart-pulse__trace { animation: la-heart-pulse-sweep 1.1s both; }
@keyframes la-heart-pulse-beat {
  0%, 6% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  19%, 21% { transform: scale(.8); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 34% { transform: scale(1.07); stroke-width: 1.9px; animation-timing-function: ease-in-out; }
  45%, 47% { transform: scale(.85); stroke-width: 2.3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57%, 61% { transform: scale(1.07); stroke-width: 1.9px; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  94%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-heart-pulse-sweep {
  0%, 5% { stroke-dasharray: 1.05 .45; stroke-dashoffset: 0; animation-timing-function: linear; }
  56%, 100% { stroke-dasharray: 1.05 .45; stroke-dashoffset: -1.5; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-pulse .la-heart-pulse__heart, .la-heart-pulse .la-heart-pulse__trace { animation: none !important; } }
`

export function HeartPulseIcon({ size = 24, animate, className, ...props }: HeartPulseIconProps) {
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
      className={`la-heart-pulse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-heart-pulse__heart">
        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
        <path className="la-heart-pulse__trace" pathLength={1} d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
      </g>
    </svg>
  )
}

export default HeartPulseIcon
