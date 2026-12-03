import { type SVGProps } from 'react'

export interface ArrowDownRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thwack! It is drawn back like a bow, flies the way it points and sticks in an unseen target, quivering on the spot, then is tugged loose and springs back into place.
const css = `
.la-arrow-down-right__quiver { transform-box: view-box; transform-origin: 17px 17px; }
.la-arrow-down-right:hover .la-arrow-down-right__arrow, .la-arrow-down-right.la-on .la-arrow-down-right__arrow { animation: la-arrow-down-right-thwack 1s both; }
.la-arrow-down-right:hover .la-arrow-down-right__quiver, .la-arrow-down-right.la-on .la-arrow-down-right__quiver { animation: la-arrow-down-right-quiver 1s both; }
@keyframes la-arrow-down-right-thwack {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  17%  { transform: translate(-1.41px, -1.41px); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  27%  { transform: translate(2.69px, 2.69px); animation-timing-function: ease-out; }
  31%, 70% { transform: translate(2.4px, 2.4px); animation-timing-function: cubic-bezier(.34, 1.3, .64, 1); }
  100% { transform: none; }
}
@keyframes la-arrow-down-right-quiver {
  0%, 27% { transform: none; animation-timing-function: ease-out; }
  31%  { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  36%  { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  41%  { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  46%  { transform: rotate(-3.5deg); animation-timing-function: ease-in-out; }
  52%  { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  58%  { transform: rotate(-1deg); animation-timing-function: ease-in-out; }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-right .la-arrow-down-right__arrow, .la-arrow-down-right .la-arrow-down-right__quiver { animation: none !important; } }
`

export function ArrowDownRightIcon({ size = 24, animate, className, ...props }: ArrowDownRightIconProps) {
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
      className={`la-arrow-down-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-down-right__arrow">
        <g className="la-arrow-down-right__quiver">
          <path d="m7 7 10 10" />
          <path d="M17 7v10H7" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowDownRightIcon
