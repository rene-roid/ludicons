import { useId, type SVGProps } from 'react'

export interface RectangleVerticalArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scrolling down a phone: the arrow draws back up, then shoots down and out under the bottom edge of the screen, while
// the next one (a prop) comes in under the top edge and glides to the middle. Both are masked at the middle of the
// frame's stroke and the frame is drawn over them, so they slip behind it.
const css = `
.la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__fx-next { opacity: 0; }
.la-rectangle-vertical-arrow-down:hover .la-rectangle-vertical-arrow-down__arrow, .la-rectangle-vertical-arrow-down.la-on .la-rectangle-vertical-arrow-down__arrow { animation: la-rectangle-vertical-arrow-down-out 1.05s both; }
.la-rectangle-vertical-arrow-down:hover .la-rectangle-vertical-arrow-down__fx-next, .la-rectangle-vertical-arrow-down.la-on .la-rectangle-vertical-arrow-down__fx-next { animation: la-rectangle-vertical-arrow-down-in 1.05s both; }
@keyframes la-rectangle-vertical-arrow-down-out {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 24% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  42%, 99.9% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-rectangle-vertical-arrow-down-in {
  0%, 41% { transform: translateY(-15px); opacity: 1; animation-timing-function: cubic-bezier(.25, .5, .4, 1); }
  92%, 99.9% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__arrow, .la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__fx-next { animation: none !important; } }
`

export function RectangleVerticalArrowDownIcon({ size = 24, animate, className, ...props }: RectangleVerticalArrowDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-rectangle-vertical-arrow-down-screen-${uid}`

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
      className={`la-rectangle-vertical-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="13.2" height="19.2" x="5.4" y="2.4" rx="1.6" fill="white" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-rectangle-vertical-arrow-down__arrow">
          <path d="M12 15V9" />
          <path d="m15 12-3 3-3-3" />
        </g>
        <g>
          <path className="la-rectangle-vertical-arrow-down__fx-next" d="M12 15V9" />
          <path className="la-rectangle-vertical-arrow-down__fx-next" d="m15 12-3 3-3-3" />
        </g>
      </g>
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    </svg>
  )
}

export default RectangleVerticalArrowDownIcon
