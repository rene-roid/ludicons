import { type SVGProps, useId } from 'react'

export interface CircleArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ring is a round window and the arrow keeps going the way it points: it draws back a little, then shoots up
// and slides out under the rim at the top, while the next arrow (a prop) slides in from under the rim at the bottom
// and eases into the middle. Both arrows are masked just inside the middle of the ring's stroke and the ring is drawn over them, so they slip behind the rim
// instead of piling onto it or being cut in mid-air. On the last frame the arrow hands back to its own place, which looks identical.
const css = `
.la-circle-arrow-up .la-circle-arrow-up__fx-next { opacity: 0; }
.la-circle-arrow-up:hover .la-circle-arrow-up__arrow, .la-circle-arrow-up.la-on .la-circle-arrow-up__arrow { animation: la-circle-arrow-up-out 1.05s both; }
.la-circle-arrow-up:hover .la-circle-arrow-up__fx-next, .la-circle-arrow-up.la-on .la-circle-arrow-up__fx-next { animation: la-circle-arrow-up-in 1.05s both; }
@keyframes la-circle-arrow-up-out {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 19% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.45, 0, .9, .6); }
  35%, 99.9% { transform: translateY(-15px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-circle-arrow-up-in {
  0%, 31% { transform: translateY(15px); opacity: 1; animation-timing-function: cubic-bezier(.2, .65, .3, 1); }
  75%, 99.9% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-arrow-up .la-circle-arrow-up__arrow, .la-circle-arrow-up .la-circle-arrow-up__fx-next { animation: none !important; } }
`

export function CircleArrowUpIcon({ size = 24, animate, className, ...props }: CircleArrowUpIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const windowId = `la-circle-arrow-up-window-${uid}`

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
      className={`la-circle-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={windowId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="9.6" fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${windowId})`}>
        <g className="la-circle-arrow-up__arrow">
          <path d="m16 12-4-4-4 4" />
          <path d="M12 16V8" />
        </g>
        {/* the next arrow, sliding in from under the far rim: only exists while the first one leaves */}
        <g>
          <path className="la-circle-arrow-up__fx-next" d="m16 12-4-4-4 4" />
          <path className="la-circle-arrow-up__fx-next" d="M12 16V8" />
        </g>
      </g>
      {/* the rim is drawn last so it covers the arrows' cut edges as they slip behind it */}
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleArrowUpIcon
