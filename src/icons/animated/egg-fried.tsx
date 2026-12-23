import { useId, type SVGProps } from 'react'

export interface EggFriedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sunny side up: the frying spreads out from the yolk until the white is solid, and the yolk is left shining in it as a sun: its rays
// burst out and wheel round and it beams, with a smile and a wink. Then it all draws in to the yolk again.
const css = `
.la-egg-fried .la-egg-fried__fx-fried { opacity: 0; }
.la-egg-fried .la-egg-fried__spread { transform-box: view-box; transform-origin: 11.5px 12.5px; }
.la-egg-fried .la-egg-fried__disc { transform-box: view-box; transform-origin: 11.5px 12.5px; }
.la-egg-fried .la-egg-fried__fx-rays { opacity: 0; transform-box: view-box; transform-origin: 11.5px 12.5px; }
.la-egg-fried .la-egg-fried__fx-face { opacity: 0; }
.la-egg-fried .la-egg-fried__eye { transform-box: view-box; transform-origin: 13px 11.7px; }
.la-egg-fried:hover .la-egg-fried__yolk, .la-egg-fried.la-on .la-egg-fried__yolk { animation: la-egg-fried-yolk 1.25s both; }
.la-egg-fried:hover .la-egg-fried__fx-fried, .la-egg-fried.la-on .la-egg-fried__fx-fried { animation: la-egg-fried-fx-fried 1.25s both; }
.la-egg-fried:hover .la-egg-fried__spread, .la-egg-fried.la-on .la-egg-fried__spread { animation: la-egg-fried-spread 1.25s both; }
.la-egg-fried:hover .la-egg-fried__disc, .la-egg-fried.la-on .la-egg-fried__disc { animation: la-egg-fried-disc 1.25s both; }
.la-egg-fried:hover .la-egg-fried__fx-rays, .la-egg-fried.la-on .la-egg-fried__fx-rays { animation: la-egg-fried-fx-rays 1.25s both; }
.la-egg-fried:hover .la-egg-fried__fx-face, .la-egg-fried.la-on .la-egg-fried__fx-face { animation: la-egg-fried-fx-face 1.25s both; }
.la-egg-fried:hover .la-egg-fried__eye, .la-egg-fried.la-on .la-egg-fried__eye { animation: la-egg-fried-eye 1.25s both; }
@keyframes la-egg-fried-yolk {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.08% { opacity: 0; animation-timing-function: steps(1, end); }
  96% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-egg-fried-fx-fried {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  96% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-egg-fried-spread {
  0% { transform: scale(0.346); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  21.6% { transform: none; animation-timing-function: steps(1, end); }
  76.8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  96% { transform: scale(0.346); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-egg-fried-disc {
  0% { transform: scale(0.610); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.6% { transform: none; animation-timing-function: steps(1, end); }
  76.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  96% { transform: scale(0.610); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-egg-fried-fx-rays {
  0% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.8% { opacity: 1; transform: rotate(12deg); animation-timing-function: linear; }
  68.8% { opacity: 1; transform: rotate(90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; transform: rotate(104deg) scale(.7); animation-timing-function: steps(1, end); }
  76.08% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-egg-fried-fx-face {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.6% { opacity: 1; animation-timing-function: steps(1, end); }
  76.8% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-egg-fried-eye {
  0% { transform: none; animation-timing-function: steps(1, end); }
  44.8% { transform: scaleY(.35); animation-timing-function: steps(1, end); }
  56% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-egg-fried .la-egg-fried__yolk, .la-egg-fried .la-egg-fried__fx-fried, .la-egg-fried .la-egg-fried__spread, .la-egg-fried .la-egg-fried__disc, .la-egg-fried .la-egg-fried__fx-rays, .la-egg-fried .la-egg-fried__fx-face, .la-egg-fried .la-egg-fried__eye { animation: none !important; } }
`

export function EggFriedIcon({ size = 24, animate, className, ...props }: EggFriedIconProps) {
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
      className={`la-egg-fried${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-egg-fried-spread-${id}`}>
          <circle className="la-egg-fried__spread" cx="11.5" cy="12.5" r="13" />
        </clipPath>
        <mask id={`la-egg-fried-sun-${id}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <circle className="la-egg-fried__disc" cx="11.5" cy="12.5" r="4.1" fill="#000" stroke="none" />
          <path className="la-egg-fried__fx-rays" stroke="#000" strokeWidth={1.9} d="M17.04 14.8 17.78 15.1M13.8 18.04 14.1 18.78M9.2 18.04 8.9 18.78M5.96 14.8 5.22 15.1M5.96 10.2 5.22 9.9M9.2 6.96 8.9 6.22M13.8 6.96 14.1 6.22M17.04 10.2 17.78 9.9" />
        </mask>
      </defs>
      <g className="la-egg-fried__fx-fried" clipPath={`url(#la-egg-fried-spread-${id})`}>
        <path className="la-egg-fried__fx-fried" mask={`url(#la-egg-fried-sun-${id})`} fill="currentColor" stroke="none" d="M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8" />
      </g>
      <path d="M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8" />
      <circle className="la-egg-fried__yolk" cx="11.5" cy="12.5" r="3.5" />
      <g className="la-egg-fried__fx-face">
        <circle className="la-egg-fried__fx-face" cx="10" cy="11.7" r=".9" fill="currentColor" stroke="none" />
        <g className="la-egg-fried__eye">
          <circle className="la-egg-fried__fx-face" cx="13" cy="11.7" r=".9" fill="currentColor" stroke="none" />
        </g>
        <path className="la-egg-fried__fx-face" strokeWidth={1.2} d="M9.7 13.9c.7 1.3 2.9 1.3 3.6 0" />
      </g>
    </svg>
  )
}

export default EggFriedIcon
