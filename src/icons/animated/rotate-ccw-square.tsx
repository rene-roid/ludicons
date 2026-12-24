import { type SVGProps, useId } from 'react'

export interface RotateCcwSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The photo is the wrong way round: mountains and a sun come up in the frame, it is tipped over onto its side, and
// then the arrow turns it a quarter anticlockwise and it stands upright again, with a beat to look at it before the
// picture goes.
const css = `
.la-rotate-ccw-square .la-rotate-ccw-square__fx-pic { opacity: 0; }
.la-rotate-ccw-square .la-rotate-ccw-square__turn { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-rotate-ccw-square:hover .la-rotate-ccw-square__turn, .la-rotate-ccw-square.la-on .la-rotate-ccw-square__turn { animation: la-rotate-ccw-square-turn 1.2s both; }
.la-rotate-ccw-square:hover .la-rotate-ccw-square__fx-pic, .la-rotate-ccw-square.la-on .la-rotate-ccw-square__fx-pic { animation: la-rotate-ccw-square-pic 1.2s both; }
@keyframes la-rotate-ccw-square-turn {
  0%, 12.5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  31.67%, 41.67% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  65.83%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-square-pic {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  0.83% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83%, 79.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  92.5% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  92.67%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-ccw-square .la-rotate-ccw-square__turn, .la-rotate-ccw-square .la-rotate-ccw-square__fx-pic { animation: none !important; } }
`

export function RotateCcwSquareIcon({ size = 24, animate, className, ...props }: RotateCcwSquareIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-rotate-ccw-square-inside-${uid}`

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
      className={`la-rotate-ccw-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={insideId}>
          <rect x="4.5" y="6" width="15" height="13.5" />
        </clipPath>
      </defs>
      <g className="la-rotate-ccw-square__turn">
        <path d="M20 9V7a2 2 0 0 0-2-2h-6" />
        <path d="m15 2-3 3 3 3" />
        <path d="M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2" />
        <g clipPath={`url(#${insideId})`}>
          <g className="la-rotate-ccw-square__fx-pic">
            <path className="la-rotate-ccw-square__fx-pic-in" fill="currentColor" stroke="none" d="M19.5 20v-3.8l-4-4.6a.8.8 0 0 0-1.2 0l-3.6 4-1.6-1.6a.8.8 0 0 0-1.1 0l-3.5 3.4V20z" />
            <circle className="la-rotate-ccw-square__fx-pic-in" cx="8" cy="10" r="1.9" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default RotateCcwSquareIcon
