import { type SVGProps } from 'react'

export interface ArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thwack! It is drawn back like a bow, flies the way it points and sticks in an unseen target, quivering on the spot, then is tugged loose and springs back into place.
const css = `
.la-arrow-right__quiver { transform-box: view-box; transform-origin: 19px 12px; }
.la-arrow-right:hover .la-arrow-right__arrow, .la-arrow-right.la-on .la-arrow-right__arrow { animation: la-arrow-right-thwack 1s both; }
.la-arrow-right:hover .la-arrow-right__quiver, .la-arrow-right.la-on .la-arrow-right__quiver { animation: la-arrow-right-quiver 1s both; }
@keyframes la-arrow-right-thwack {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  17%  { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  27%  { transform: translate(3.8px, 0px); animation-timing-function: ease-out; }
  31%, 70% { transform: translate(3.4px, 0px); animation-timing-function: cubic-bezier(.34, 1.3, .64, 1); }
  100% { transform: none; }
}
@keyframes la-arrow-right-quiver {
  0%, 27% { transform: none; animation-timing-function: ease-out; }
  31%  { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  36%  { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  41%  { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  46%  { transform: rotate(-3.5deg); animation-timing-function: ease-in-out; }
  52%  { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  58%  { transform: rotate(-1deg); animation-timing-function: ease-in-out; }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-right .la-arrow-right__arrow, .la-arrow-right .la-arrow-right__quiver { animation: none !important; } }
`

export function ArrowRightIcon({ size = 24, animate, className, ...props }: ArrowRightIconProps) {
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
      className={`la-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-right__arrow">
        <g className="la-arrow-right__quiver">
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowRightIcon
