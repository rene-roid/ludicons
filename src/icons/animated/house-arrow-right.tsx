import type { SVGProps } from 'react'
import { useId } from 'react'

export interface HouseArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heading out: the arrow is drawn back into the house and the front door swings shut on its hinges with a slam that rocks the whole house up onto its
// corner;
// then the door is thrown open and the arrow shoots out through it to the right.
const css = `
.la-house-arrow-right .la-house-arrow-right__fx-door { opacity: 0; transform-box: view-box; transform-origin: 9.4px 12px; transform: scaleX(0) skewY(-28deg); }
.la-house-arrow-right .la-house-arrow-right__house { transform-box: view-box; transform-origin: 20px 22px; }
.la-house-arrow-right:hover .la-house-arrow-right__house, .la-house-arrow-right.la-on .la-house-arrow-right__house { animation: la-house-arrow-right-rock 1.2s both; }
.la-house-arrow-right:hover .la-house-arrow-right__fx-door, .la-house-arrow-right.la-on .la-house-arrow-right__fx-door { animation: la-house-arrow-right-door 1.2s both; }
.la-house-arrow-right:hover .la-house-arrow-right__arrow, .la-house-arrow-right.la-on .la-house-arrow-right__arrow { animation: la-house-arrow-right-leave 1.2s both; }
@keyframes la-house-arrow-right-door {
  0%, 16% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: cubic-bezier(.45, .1, .8, .7); }
  35%, 58% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.35, .1, .5, 1); }
  70%, 100% { opacity: 1; transform: scaleX(0) skewY(-28deg); }
}
@keyframes la-house-arrow-right-rock {
  0%, 34.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.5% { transform: rotate(4.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.5%, 100% { transform: none; }
}
@keyframes la-house-arrow-right-leave {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  23%, 62% { transform: translateX(-13px); animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-house-arrow-right .la-house-arrow-right__house, .la-house-arrow-right .la-house-arrow-right__fx-door, .la-house-arrow-right .la-house-arrow-right__arrow { animation: none !important; } }
`

export function HouseArrowRightIcon({ size = 24, animate, className, ...props }: HouseArrowRightIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-house-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-house-arrow-right-doorway`}>
          <path d="M9.2 12.2h5.6v9.8H9.2z" />
        </clipPath>
        <clipPath id={`${id}-house-arrow-right-inside`}>
          <path d="M10 0h14v24H10z" />
        </clipPath>
      </defs>
      <g className="la-house-arrow-right__house">
        <g clipPath={`url(#${id}-house-arrow-right-doorway)`} fill="currentColor" stroke="none">
          <path className="la-house-arrow-right__fx-door" fillRule="evenodd" d="M9.4 12h5.2v10H9.4zM12.9 16a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z" />
        </g>
        <path d="M12.353 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v2.344" />
        <path d="M14.87 12.508A1 1 0 0 0 14 12h-4a1 1 0 0 0-1 1v8" />
      </g>
      {/* the arrow passes behind the far door post */}
      <g clipPath={`url(#${id}-house-arrow-right-inside)`}>
        <g className="la-house-arrow-right__arrow">
          <path d="m17.999 21 3-3h-6" />
          <path d="m20.999 18-3-3" />
        </g>
      </g>
    </svg>
  )
}

export default HouseArrowRightIcon
