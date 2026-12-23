import { useId, type SVGProps } from 'react'

export interface CirclePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more: a plus is a minus with a bar added. The ring is a round window: the upright dips, then shoots up out of
// the sign and away behind the top of the rim, leaving the crossbar alone for a beat; then it drops back in from
// above, faster and faster, and slams down through the crossbar, driving the whole sign 1.2u down, and the finished
// plus eases back up to its place. The bars keep their size and the ring is drawn over the window's edge.
const css = `
.la-circle-plus:hover .la-circle-plus__upright, .la-circle-plus.la-on .la-circle-plus__upright { animation: la-circle-plus-drop 1s both; }
.la-circle-plus:hover .la-circle-plus__bar, .la-circle-plus.la-on .la-circle-plus__bar { animation: la-circle-plus-knock 1s both; }
@keyframes la-circle-plus-drop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  30%, 42% { transform: translateY(-15.5px); animation-timing-function: cubic-bezier(.4, 0, .9, .6); }
  60%, 66% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-circle-plus-knock {
  0%, 57% { transform: none; animation-timing-function: linear; }
  60%, 66% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-plus .la-circle-plus__upright, .la-circle-plus .la-circle-plus__bar { animation: none !important; } }
`

export function CirclePlusIcon({ size = 24, animate, className, ...props }: CirclePlusIconProps) {
  const maskId = `la-circle-plus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-circle-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <path className="la-circle-plus__bar" d="M8 12h8" />
        <path className="la-circle-plus__upright" d="M12 8v8" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CirclePlusIcon
