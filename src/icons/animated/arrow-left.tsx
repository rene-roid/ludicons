import { type SVGProps } from 'react'

export interface ArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thwack! It is drawn back like a bow, flies the way it points and sticks in an unseen target, quivering on the spot, then is tugged loose and springs back into place.
const css = `
.la-arrow-left__quiver { transform-box: view-box; transform-origin: 5px 12px; }
.la-arrow-left:hover .la-arrow-left__arrow, .la-arrow-left.la-on .la-arrow-left__arrow { animation: la-arrow-left-thwack 1s both; }
.la-arrow-left:hover .la-arrow-left__quiver, .la-arrow-left.la-on .la-arrow-left__quiver { animation: la-arrow-left-quiver 1s both; }
@keyframes la-arrow-left-thwack {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  17%  { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  27%  { transform: translate(-3.8px, 0px); animation-timing-function: ease-out; }
  31%, 70% { transform: translate(-3.4px, 0px); animation-timing-function: cubic-bezier(.34, 1.3, .64, 1); }
  100% { transform: none; }
}
@keyframes la-arrow-left-quiver {
  0%, 27% { transform: none; animation-timing-function: ease-out; }
  31%  { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  36%  { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  41%  { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  46%  { transform: rotate(-3.5deg); animation-timing-function: ease-in-out; }
  52%  { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  58%  { transform: rotate(-1deg); animation-timing-function: ease-in-out; }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-left .la-arrow-left__arrow, .la-arrow-left .la-arrow-left__quiver { animation: none !important; } }
`

export function ArrowLeftIcon({ size = 24, animate, className, ...props }: ArrowLeftIconProps) {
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
      className={`la-arrow-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-left__arrow">
        <g className="la-arrow-left__quiver">
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowLeftIcon
