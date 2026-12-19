import type { SVGProps } from 'react'

export interface CirclePowerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the stem is lifted a touch, then shoved 3u down into the middle of the power ring like a plunger, and
// the shove spins the ring up: it winds back a little and whirls a full turn clockwise, slowing down, while the stem
// stays pushed in (its caps 1u inside the ring's stroke). As the gap comes back round to the top the stem springs back
// up out through it. A full turn lands on the same picture, so it hands over to `none` in one step.
const css = `
.la-circle-power .la-circle-power__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-power:hover .la-circle-power__stem, .la-circle-power.la-on .la-circle-power__stem { animation: la-circle-power-plunge 1.3s both; }
.la-circle-power:hover .la-circle-power__ring, .la-circle-power.la-on .la-circle-power__ring { animation: la-circle-power-spin 1.3s both; }
@keyframes la-circle-power-plunge {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21%, 67% { transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-circle-power-spin {
  0%, 8% { transform: none; animation-timing-function: ease-in-out; }
  19% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.3, .55, .3, 1); }
  74% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  75%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-power .la-circle-power__stem, .la-circle-power .la-circle-power__ring { animation: none !important; } }
`

export function CirclePowerIcon({ size = 24, animate, className, ...props }: CirclePowerIconProps) {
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
      className={`la-circle-power${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-power__stem" d="M12 7v4" />
      <path className="la-circle-power__ring" d="M7.998 9.003a5 5 0 1 0 8-.005" />
    </svg>
  )
}

export default CirclePowerIcon
