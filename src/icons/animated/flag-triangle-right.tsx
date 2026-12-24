import { type SVGProps, useId } from 'react'

export interface FlagTriangleRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Point marked: the pennant is let down its pole and run up again to the top, turning solid from the pole
// outward on the way; it stands for a beat, and the ink runs out through the tip.
const css = `
.la-flag-triangle-right .la-flag-triangle-right__fx-up { opacity: 0; }
.la-flag-triangle-right:hover .la-flag-triangle-right__flag, .la-flag-triangle-right.la-on .la-flag-triangle-right__flag { animation: la-flag-triangle-right-flag 0.95s both; }
.la-flag-triangle-right:hover .la-flag-triangle-right__fx-up, .la-flag-triangle-right.la-on .la-flag-triangle-right__fx-up { animation: la-flag-triangle-right-show 0.95s both; }
.la-flag-triangle-right:hover .la-flag-triangle-right__fx-up-cloth, .la-flag-triangle-right.la-on .la-flag-triangle-right__fx-up-cloth { animation: la-flag-triangle-right-cloth 0.95s both; }
.la-flag-triangle-right:hover .la-flag-triangle-right__fx-up-ink, .la-flag-triangle-right.la-on .la-flag-triangle-right__fx-up-ink { animation: la-flag-triangle-right-ink 0.95s both; }
@keyframes la-flag-triangle-right-flag {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.11% { opacity: 0; animation-timing-function: steps(1, end); }
  96.84%, 100% { opacity: 1; }
}
@keyframes la-flag-triangle-right-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; animation-timing-function: steps(1, end); }
  96.84%, 100% { opacity: 0; }
}
@keyframes la-flag-triangle-right-cloth {
  0%, 3.16% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.26%, 30.53% { transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  56.84%, 100% { transform: none; }
}
@keyframes la-flag-triangle-right-ink {
  0%, 31.58% { transform: translate(-15px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.68%, 71.58% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: translate(15px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-flag-triangle-right .la-flag-triangle-right__flag, .la-flag-triangle-right .la-flag-triangle-right__fx-up, .la-flag-triangle-right .la-flag-triangle-right__fx-up-cloth, .la-flag-triangle-right .la-flag-triangle-right__fx-up-ink { animation: none !important; } }
`

export function FlagTriangleRightIcon({ size = 24, animate, className, ...props }: FlagTriangleRightIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clothId = `la-flag-triangle-right-cloth-${uid}`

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
      className={`la-flag-triangle-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clothId}>
          <path d="M6 15.5V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5z" />
        </clipPath>
      </defs>
      <path className="la-flag-triangle-right__flag" d="M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5" />
      <g className="la-flag-triangle-right__fx-up">
        <path className="la-flag-triangle-right__fx-up-in" d="M6 22V2.8" />
        <g className="la-flag-triangle-right__fx-up-cloth">
          <path className="la-flag-triangle-right__fx-up-in" d="M6 15.5V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5" />
          <g clipPath={`url(#${clothId})`}>
            <path className="la-flag-triangle-right__fx-up-ink" fill="currentColor" stroke="none" d="M5 0h15v18h-15z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default FlagTriangleRightIcon
