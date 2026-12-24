import { type SVGProps, useId } from 'react'

export interface SquarePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Will it hit the corner? The square is an old TV on standby: a little block drifts across the screen, bounces off
// one wall, the floor, the other wall, on and on, and then, at last, it goes dead into the corner; the whole
// screen flashes solid, twice, and goes blank.
const css = `
.la-square-playful .la-square-playful__fx-logo { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-playful .la-square-playful__fx-flash, .la-square-playful .la-square-playful__fx-logo { opacity: 0; }
.la-square-playful:hover .la-square-playful__screen, .la-square-playful.la-on .la-square-playful__screen { animation: la-square-playful-screen 1.5s both; }
.la-square-playful:hover .la-square-playful__fx-logo, .la-square-playful.la-on .la-square-playful__fx-logo { animation: la-square-playful-show-logo 1.5s both; }
.la-square-playful:hover .la-square-playful__fx-flash, .la-square-playful.la-on .la-square-playful__fx-flash { animation: la-square-playful-show-flash 1.5s both; }
.la-square-playful:hover .la-square-playful__level, .la-square-playful.la-on .la-square-playful__level { animation: la-square-playful-level 1.5s both; }
@keyframes la-square-playful-screen {
  0% { transform: none; animation-timing-function: linear; }
  62% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.667% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-square-playful-show-logo {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  0.667% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6% { opacity: 1; transform: none; animation-timing-function: linear; }
  17.2% { opacity: 1; transform: translate(5.3px, 3.18px); animation-timing-function: linear; }
  24.667% { opacity: 1; transform: translate(1.77px, 5.3px); animation-timing-function: linear; }
  39.6% { opacity: 1; transform: translate(-5.3px, 1.06px); animation-timing-function: linear; }
  62% { opacity: 1; transform: translate(5.3px, -5.3px); animation-timing-function: steps(1, end); }
  74.733%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-playful-show-flash {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  66.667% { opacity: 0; animation-timing-function: steps(1, end); }
  71.333% { opacity: 1; animation-timing-function: steps(1, end); }
  92.667%, 100% { opacity: 0; }
}
@keyframes la-square-playful-level {
  0% { transform: none; animation-timing-function: linear; }
  80.667% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92.667% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  95.333%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-playful .la-square-playful__screen, .la-square-playful .la-square-playful__fx-logo, .la-square-playful .la-square-playful__fx-flash, .la-square-playful .la-square-playful__level { animation: none !important; } }
`

export function SquarePlayfulIcon({ size = 24, animate, className, ...props }: SquarePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-square-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-square-playful-level-${uid}`}>
          <path className="la-square-playful__level" d="M0 2h24v20H0z" />
        </clipPath>
      </defs>
      <g className="la-square-playful__screen">
        <g clipPath={`url(#la-square-playful-level-${uid})`}>
          <rect className="la-square-playful__fx-flash" width="18" height="18" x="3" y="3" rx="2" fill="currentColor" />
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <rect className="la-square-playful__fx-logo" width="5" height="5" x="9.5" y="9.5" rx=".9" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquarePlayfulIcon
