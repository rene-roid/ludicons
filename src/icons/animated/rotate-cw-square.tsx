import { type SVGProps, useId } from 'react'

export interface RotateCwSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The portrait is the wrong way round: somebody pops up in the frame, it is tipped over onto its side with them in
// it, and then the arrow turns it a quarter clockwise and they are upright again, with a beat to look at them
// before they duck out.
const css = `
.la-rotate-cw-square .la-rotate-cw-square__fx-pic { opacity: 0; }
.la-rotate-cw-square .la-rotate-cw-square__turn { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-rotate-cw-square:hover .la-rotate-cw-square__turn, .la-rotate-cw-square.la-on .la-rotate-cw-square__turn { animation: la-rotate-cw-square-turn 1.2s both; }
.la-rotate-cw-square:hover .la-rotate-cw-square__fx-pic, .la-rotate-cw-square.la-on .la-rotate-cw-square__fx-pic { animation: la-rotate-cw-square-pic 1.2s both; }
@keyframes la-rotate-cw-square-turn {
  0%, 12.5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  31.67%, 41.67% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  65.83%, 100% { transform: none; }
}
@keyframes la-rotate-cw-square-pic {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  0.83% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83%, 79.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  92.5% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  92.67%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-cw-square .la-rotate-cw-square__turn, .la-rotate-cw-square .la-rotate-cw-square__fx-pic { animation: none !important; } }
`

export function RotateCwSquareIcon({ size = 24, animate, className, ...props }: RotateCwSquareIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-rotate-cw-square-inside-${uid}`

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
      className={`la-rotate-cw-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={insideId}>
          <rect x="4.5" y="6" width="15" height="13.5" />
        </clipPath>
      </defs>
      <g className="la-rotate-cw-square__turn">
        <path d="M12 5H6a2 2 0 0 0-2 2v3" />
        <path d="m9 8 3-3-3-3" />
        <path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <g clipPath={`url(#${insideId})`}>
          <g className="la-rotate-cw-square__fx-pic">
            <circle className="la-rotate-cw-square__fx-pic-in" cx="12" cy="11.9" r="2.5" fill="currentColor" stroke="none" />
            <path className="la-rotate-cw-square__fx-pic-in" fill="currentColor" stroke="none" d="M6.8 20c0-2.8 2.2-4.4 5.2-4.4s5.2 1.6 5.2 4.4z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default RotateCwSquareIcon
