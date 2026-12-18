import { useId, type SVGProps } from 'react'

export interface CircleListIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flicked: the ring is a round window onto a long list. A finger pulls the rows down a little, then flicks them: the
// list shoots up and coasts to a stop a page later, the three rows slipping out under the top of the rim while the
// next page of rows (props) comes up from under the bottom rim and slows into their places. The window's edge is soft:
// the rows are masked by a radial fade that is solid out to r 6.8 (every row at rest ends by r 6.66) and gone at r 8.6,
// so a row fades out before it reaches the ring instead of fusing with it. The next page starts 6u below the last row
// (14u down), so at both ends of the scroll every row out of place is fully faded; on the last frame the list hands
// back to its own rows, which look identical.
const css = `
.la-circle-list .la-circle-list__fx-row { opacity: 0; }
.la-circle-list:hover .la-circle-list__rows, .la-circle-list.la-on .la-circle-list__rows { animation: la-circle-list-flick 1s both; }
.la-circle-list:hover .la-circle-list__fx-row, .la-circle-list.la-on .la-circle-list__fx-row { animation: la-circle-list-page 1s both; }
@keyframes la-circle-list-flick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 17% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.25, .7, .3, 1); }
  86%, 99.9% { transform: translateY(-14px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-circle-list-page {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-list .la-circle-list__rows, .la-circle-list .la-circle-list__fx-row { animation: none !important; } }
`

export function CircleListIcon({ size = 24, animate, className, ...props }: CircleListIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const windowId = `la-circle-list-window-${uid}`
  const fadeId = `la-circle-list-fade-${uid}`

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
      className={`la-circle-list${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <radialGradient id={fadeId} gradientUnits="userSpaceOnUse" cx="12" cy="12" r="8.6">
          <stop offset=".79" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id={windowId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="8.6" fill={`url(#${fadeId})`} stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${windowId})`}>
        <g className="la-circle-list__rows">
          <path d="M12 12h4" />
          <path d="M12 16h4" />
          <path d="M12 8h4" />
          <path d="M8 12h.01" />
          <path d="M8 16h.01" />
          <path d="M8 8h.01" />
          {/* the next page of the list, waiting under the bottom rim */}
          <path className="la-circle-list__fx-row" d="M12 22h4" />
          <path className="la-circle-list__fx-row" d="M8 22h.01" />
          <path className="la-circle-list__fx-row" d="M12 26h4" />
          <path className="la-circle-list__fx-row" d="M8 26h.01" />
          <path className="la-circle-list__fx-row" d="M12 30h4" />
          <path className="la-circle-list__fx-row" d="M8 30h.01" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleListIcon
