import { useId, type SVGProps } from 'react'

export interface CircleMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taken away, circle-plus's round window with the bar going out along its own axis: the minus draws back to the left,
// then shoots off to the right and away behind the rim, leaving the ring empty for a beat; then the next one slides in
// from behind the left of the rim, fast, and brakes into the middle. The bar jumps from one side to the other while it
// is out of sight, keeps its size, and the ring is drawn over the window's edge.
const css = `
.la-circle-minus:hover .la-circle-minus__bar, .la-circle-minus.la-on .la-circle-minus__bar { animation: la-circle-minus-take 1s both; }
@keyframes la-circle-minus-take {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translateX(-2.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  38% { transform: translateX(15.5px); animation-timing-function: steps(1, end); }
  38.1%, 50% { transform: translateX(-15.5px); animation-timing-function: cubic-bezier(.15, .6, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-minus .la-circle-minus__bar { animation: none !important; } }
`

export function CircleMinusIcon({ size = 24, animate, className, ...props }: CircleMinusIconProps) {
  const maskId = `la-circle-minus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-circle-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the round window: ends in the middle of the ring's stroke, so the bar slips behind the rim */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path className="la-circle-minus__bar" d="M8 12h8" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleMinusIcon
