import { type SVGProps, useId } from 'react'

export interface FerrisWheelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All aboard: a cabin hangs itself on every spoke, the wheel carries them once right round, each one staying upright
// as it goes over the top, and then they are gone and the wheel is empty.
const css = `
.la-ferris-wheel .la-ferris-wheel__fx-turn { opacity: 0; }
.la-ferris-wheel .la-ferris-wheel__fx-turn { transform-box: view-box; transform-origin: 12px 12px; }
.la-ferris-wheel .la-ferris-wheel__fx-turn-cabin { transform-box: fill-box; transform-origin: center; }
.la-ferris-wheel:hover .la-ferris-wheel__ticks, .la-ferris-wheel.la-on .la-ferris-wheel__ticks { animation: la-ferris-wheel-ticks-show 1.2s steps(1, end) both; }
.la-ferris-wheel:hover .la-ferris-wheel__fx-turn, .la-ferris-wheel.la-on .la-ferris-wheel__fx-turn { animation: la-ferris-wheel-fx-turn-show 1.2s steps(1, end) both, la-ferris-wheel-fx-turn 1.2s both; }
.la-ferris-wheel:hover .la-ferris-wheel__fx-turn-cabin, .la-ferris-wheel.la-on .la-ferris-wheel__fx-turn-cabin { animation: la-ferris-wheel-fx-turn-cabin 1.2s both; }
@keyframes la-ferris-wheel-ticks-show {
  0% { opacity: 1; }
  5% { opacity: 0; }
  90.83% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ferris-wheel-fx-turn-show {
  0% { opacity: 0; }
  5% { opacity: 1; }
  90.83% { opacity: 0; }
}
@keyframes la-ferris-wheel-fx-turn {
  0% { transform: none; }
  15.83% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  80% { transform: rotate(360deg); }
  100% { transform: rotate(360deg); }
}
@keyframes la-ferris-wheel-fx-turn-cabin {
  0% { transform: scale(.4); }
  5% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  80% { transform: rotate(-360deg); }
  83.33% { transform: rotate(-360deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83% { transform: rotate(-360deg) scale(.4); }
  100% { transform: rotate(-360deg) scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-ferris-wheel .la-ferris-wheel__ticks, .la-ferris-wheel .la-ferris-wheel__fx-turn, .la-ferris-wheel .la-ferris-wheel__fx-turn-cabin { animation: none !important; } }
`

export function FerrisWheelIcon({ size = 24, animate, className, ...props }: FerrisWheelIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frontId = `la-ferris-wheel-front-${uid}`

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
      className={`la-ferris-wheel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={frontId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-ferris-wheel__fx-turn">
            <path className="la-ferris-wheel__fx-turn-cabin" fill="black" stroke="black" strokeWidth={1.6} d="M10.8 0.5h2.4a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3h-2.4a1.3 1.3 0 0 1-1.3-1.3v-2.4a1.3 1.3 0 0 1 1.3-1.3zM10.8 1.7v1.3h2.4v-1.3z" />
            <path className="la-ferris-wheel__fx-turn-cabin" fill="black" stroke="black" strokeWidth={1.6} d="M18.59 5h2.4a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3h-2.4a1.3 1.3 0 0 1-1.3-1.3v-2.4a1.3 1.3 0 0 1 1.3-1.3zM18.59 6.2v1.3h2.4v-1.3z" />
            <path className="la-ferris-wheel__fx-turn-cabin" fill="black" stroke="black" strokeWidth={1.6} d="M18.59 14h2.4a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3h-2.4a1.3 1.3 0 0 1-1.3-1.3v-2.4a1.3 1.3 0 0 1 1.3-1.3zM18.59 15.2v1.3h2.4v-1.3z" />
            <path className="la-ferris-wheel__fx-turn-cabin" fill="black" stroke="black" strokeWidth={1.6} d="M3.01 14h2.4a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3h-2.4a1.3 1.3 0 0 1-1.3-1.3v-2.4a1.3 1.3 0 0 1 1.3-1.3zM3.01 15.2v1.3h2.4v-1.3z" />
            <path className="la-ferris-wheel__fx-turn-cabin" fill="black" stroke="black" strokeWidth={1.6} d="M3.01 5h2.4a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3h-2.4a1.3 1.3 0 0 1-1.3-1.3v-2.4a1.3 1.3 0 0 1 1.3-1.3zM3.01 6.2v1.3h2.4v-1.3z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${frontId})`}>
        <circle cx="12" cy="12" r="2" />
        <path d="m9 22 3-8 3 8" />
        <path d="M8 22h8" />
        <path d="M18 18.7a9 9 0 1 0-12 0" />
      </g>
      <g className="la-ferris-wheel__ticks">
        <path d="M12 2v4" />
        <path d="m6.8 15-3.5 2" />
        <path d="m20.7 7-3.5 2" />
        <path d="M6.8 9 3.3 7" />
        <path d="m20.7 17-3.5-2" />
      </g>
      <g className="la-ferris-wheel__fx-turn">
        <path className="la-ferris-wheel__fx-turn-cabin" fillRule="evenodd" fill="currentColor" stroke="none" d="M10.8 0.5h2.4a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3h-2.4a1.3 1.3 0 0 1-1.3-1.3v-2.4a1.3 1.3 0 0 1 1.3-1.3zM10.8 1.7v1.3h2.4v-1.3z" />
        <path className="la-ferris-wheel__fx-turn-cabin" fillRule="evenodd" fill="currentColor" stroke="none" d="M18.59 5h2.4a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3h-2.4a1.3 1.3 0 0 1-1.3-1.3v-2.4a1.3 1.3 0 0 1 1.3-1.3zM18.59 6.2v1.3h2.4v-1.3z" />
        <path className="la-ferris-wheel__fx-turn-cabin" fillRule="evenodd" fill="currentColor" stroke="none" d="M18.59 14h2.4a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3h-2.4a1.3 1.3 0 0 1-1.3-1.3v-2.4a1.3 1.3 0 0 1 1.3-1.3zM18.59 15.2v1.3h2.4v-1.3z" />
        <path className="la-ferris-wheel__fx-turn-cabin" fillRule="evenodd" fill="currentColor" stroke="none" d="M3.01 14h2.4a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3h-2.4a1.3 1.3 0 0 1-1.3-1.3v-2.4a1.3 1.3 0 0 1 1.3-1.3zM3.01 15.2v1.3h2.4v-1.3z" />
        <path className="la-ferris-wheel__fx-turn-cabin" fillRule="evenodd" fill="currentColor" stroke="none" d="M3.01 5h2.4a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3h-2.4a1.3 1.3 0 0 1-1.3-1.3v-2.4a1.3 1.3 0 0 1 1.3-1.3zM3.01 6.2v1.3h2.4v-1.3z" />
      </g>
    </svg>
  )
}

export default FerrisWheelIcon
