import { type SVGProps, useId } from 'react'

export interface HouseHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Home is where the heart is: night comes down over the house, a warm white heart lights up in it and beats,
// lub-dub, and on the second beat two little hearts burst out through the roof; then day breaks.
const css = `
.la-house-heart .la-house-heart__beat { transform-box: view-box; transform-origin: 12px 13px; }
.la-house-heart .la-house-heart__fx-lit { transform-box: view-box; transform-origin: 12px 13px; }
.la-house-heart .la-house-heart__fx-left { transform-box: fill-box; transform-origin: center; }
.la-house-heart .la-house-heart__fx-right { transform-box: fill-box; transform-origin: center; }
.la-house-heart .la-house-heart__fx-lit, .la-house-heart .la-house-heart__fx-night, .la-house-heart .la-house-heart__fx-left, .la-house-heart .la-house-heart__fx-right { opacity: 0; }
.la-house-heart:hover .la-house-heart__night, .la-house-heart.la-on .la-house-heart__night { animation: la-house-heart-night 1.35s both; }
.la-house-heart:hover .la-house-heart__fx-night, .la-house-heart.la-on .la-house-heart__fx-night { animation: la-house-heart-show-night 1.35s both; }
.la-house-heart:hover .la-house-heart__fx-lit, .la-house-heart.la-on .la-house-heart__fx-lit { animation: la-house-heart-show-lit 1.35s both; }
.la-house-heart:hover .la-house-heart__beat, .la-house-heart.la-on .la-house-heart__beat { animation: la-house-heart-beat 1.35s both; }
.la-house-heart:hover .la-house-heart__fx-left, .la-house-heart.la-on .la-house-heart__fx-left { animation: la-house-heart-show-left 1.35s both; }
.la-house-heart:hover .la-house-heart__fx-right, .la-house-heart.la-on .la-house-heart__fx-right { animation: la-house-heart-show-right 1.35s both; }
@keyframes la-house-heart-night {
  0% { transform: translateY(-21px); animation-timing-function: linear; }
  1.481% { transform: translateY(-21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: none; animation-timing-function: linear; }
  72.593% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.111% { transform: translateY(-21px); animation-timing-function: steps(1, end); }
  94.074%, 100% { transform: none; }
}
@keyframes la-house-heart-show-night {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.481% { opacity: 1; animation-timing-function: steps(1, end); }
  91.111%, 100% { opacity: 0; }
}
@keyframes la-house-heart-show-lit {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  24.444% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.852% { opacity: 1; transform: none; animation-timing-function: linear; }
  88.889% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  91.185%, 100% { opacity: 0; transform: none; }
}
@keyframes la-house-heart-beat {
  0% { transform: none; animation-timing-function: linear; }
  34.815% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: scale(1.18); animation-timing-function: ease-in-out; }
  45.926% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.852% { transform: scale(1.32); animation-timing-function: linear; }
  56.296% { transform: scale(1.32); animation-timing-function: ease-in-out; }
  71.111%, 100% { transform: none; }
}
@keyframes la-house-heart-show-left {
  0% { opacity: 0; transform: translate(4px, 4.5px) scale(.3); animation-timing-function: steps(1, end); }
  48.889% { opacity: 1; transform: translate(4px, 4.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.741% { opacity: 1; transform: none; animation-timing-function: linear; }
  71.111% { opacity: 1; transform: translateY(-.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.519% { opacity: 1; transform: translateY(-.4px) scale(.2); animation-timing-function: steps(1, end); }
  78.593%, 100% { opacity: 0; transform: none; }
}
@keyframes la-house-heart-show-right {
  0% { opacity: 0; transform: translate(-4px, 4.5px) scale(.3); animation-timing-function: steps(1, end); }
  48.889% { opacity: 1; transform: translate(-4px, 4.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.741% { opacity: 1; transform: none; animation-timing-function: linear; }
  71.111% { opacity: 1; transform: translateY(-.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.519% { opacity: 1; transform: translateY(-.4px) scale(.2); animation-timing-function: steps(1, end); }
  78.593%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-house-heart .la-house-heart__night, .la-house-heart .la-house-heart__fx-night, .la-house-heart .la-house-heart__fx-lit, .la-house-heart .la-house-heart__beat, .la-house-heart .la-house-heart__fx-left, .la-house-heart .la-house-heart__fx-right { animation: none !important; } }
`

export function HouseHeartIcon({ size = 24, animate, className, ...props }: HouseHeartIconProps) {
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
      className={`la-house-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-heart-house-${uid}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`la-house-heart-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-house-heart__beat">
            <path className="la-house-heart__fx-lit" fill="#000" stroke="#000" d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
          </g>
        </mask>
        <mask id={`la-house-heart-day-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g clipPath={`url(#la-house-heart-house-${uid})`}>
            <g className="la-house-heart__night">
              <path className="la-house-heart__fx-night" fill="#000" stroke="none" d="M2 1h20v21H2z" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-house-heart-day-${uid})`}>
        <path d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
      </g>
      <g mask={`url(#la-house-heart-lit-${uid})`}>
        <g clipPath={`url(#la-house-heart-house-${uid})`}>
          <g className="la-house-heart__night">
            <path className="la-house-heart__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
          </g>
        </g>
      </g>
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path className="la-house-heart__fx-left" fill="currentColor" stroke="none" d="M3.4 6.1 1.35 4A1.45 1.45 0 0 1 3.4 1.95 1.45 1.45 0 0 1 5.45 4z" />
      <path className="la-house-heart__fx-right" fill="currentColor" stroke="none" d="M20.6 6.1 18.55 4A1.45 1.45 0 0 1 20.6 1.95 1.45 1.45 0 0 1 22.65 4z" />
    </svg>
  )
}

export default HouseHeartIcon
