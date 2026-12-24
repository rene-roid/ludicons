import { type SVGProps, useId } from 'react'

export interface DicesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thrown: both dice tumble once right over, the back one a beat behind, with other faces showing on the way; as they
// come to rest the pair closes in solid with light pips, and opens up again.
const css = `
.la-dices .la-dices__front, .la-dices .la-dices__hole-front { transform-box: view-box; transform-origin: 8px 16px; }
.la-dices .la-dices__back, .la-dices .la-dices__hole-back { transform-box: view-box; transform-origin: 14.94px 9.03px; }
.la-dices .la-dices__fx-back, .la-dices .la-dices__fx-ink, .la-dices .la-dices__fx-face-front, .la-dices .la-dices__fx-face-back { opacity: 0; }
.la-dices:hover .la-dices__front, .la-dices.la-on .la-dices__front { animation: la-dices-front 1.2s both; }
.la-dices:hover .la-dices__back, .la-dices.la-on .la-dices__back { animation: la-dices-back 1.2s both; }
.la-dices:hover .la-dices__pips-front, .la-dices.la-on .la-dices__pips-front { animation: la-dices-pips-front 1.2s both; }
.la-dices:hover .la-dices__pips-back, .la-dices.la-on .la-dices__pips-back { animation: la-dices-pips-back 1.2s both; }
.la-dices:hover .la-dices__fx-face-front, .la-dices.la-on .la-dices__fx-face-front { animation: la-dices-fx-face-front 1.2s both; }
.la-dices:hover .la-dices__fx-face-back, .la-dices.la-on .la-dices__fx-face-back { animation: la-dices-fx-face-back 1.2s both; }
.la-dices:hover .la-dices__hole-front, .la-dices.la-on .la-dices__hole-front { animation: la-dices-hole-front 1.2s both; }
.la-dices:hover .la-dices__hole-back, .la-dices.la-on .la-dices__hole-back { animation: la-dices-hole-back 1.2s both; }
.la-dices:hover .la-dices__fx-ink, .la-dices.la-on .la-dices__fx-ink { animation: la-dices-fx-ink 1.2s both; }
.la-dices:hover .la-dices__real-back, .la-dices.la-on .la-dices__real-back { animation: la-dices-real-back 1.2s both; }
.la-dices:hover .la-dices__fx-back, .la-dices.la-on .la-dices__fx-back { animation: la-dices-fx-back 1.2s both; }
@keyframes la-dices-front {
  0% { transform: none; animation-timing-function: linear; }
  3% { transform: translate(0.23px, -0.23px) rotate(4.6deg); animation-timing-function: linear; }
  6% { transform: translate(0.67px, -0.67px) rotate(17.5deg); animation-timing-function: linear; }
  9% { transform: translate(0.9px, -0.9px) rotate(37.4deg); animation-timing-function: linear; }
  12% { transform: translate(0.9px, -0.9px) rotate(63.1deg); animation-timing-function: linear; }
  15% { transform: translate(0.9px, -0.9px) rotate(93.3deg); animation-timing-function: linear; }
  18% { transform: translate(0.9px, -0.9px) rotate(126.7deg); animation-timing-function: linear; }
  21% { transform: translate(0.9px, -0.9px) rotate(162deg); animation-timing-function: linear; }
  24% { transform: translate(0.9px, -0.9px) rotate(198deg); animation-timing-function: linear; }
  27% { transform: translate(0.9px, -0.9px) rotate(233.3deg); animation-timing-function: linear; }
  30% { transform: translate(0.9px, -0.9px) rotate(266.7deg); animation-timing-function: linear; }
  33% { transform: translate(0.9px, -0.9px) rotate(296.9deg); animation-timing-function: linear; }
  36% { transform: translate(0.9px, -0.9px) rotate(322.6deg); animation-timing-function: linear; }
  39% { transform: translate(0.67px, -0.67px) rotate(342.5deg); animation-timing-function: linear; }
  42% { transform: translate(0.23px, -0.23px) rotate(355.4deg); animation-timing-function: linear; }
  44.92% { transform: translate(0px, 0px) rotate(360deg); animation-timing-function: steps(1, end); }
  45%, 100% { transform: none; }
}
@keyframes la-dices-back {
  0%, 5.83% { transform: none; animation-timing-function: linear; }
  8.75% { transform: translate(0px, 0px) rotate(-4deg); animation-timing-function: linear; }
  11.67% { transform: translate(0px, 0px) rotate(-15.5deg); animation-timing-function: linear; }
  14.58% { transform: translate(0px, 0px) rotate(-33.2deg); animation-timing-function: linear; }
  17.5% { transform: translate(0px, 0px) rotate(-56.3deg); animation-timing-function: linear; }
  20.42% { transform: translate(0px, 0px) rotate(-83.5deg); animation-timing-function: linear; }
  23.33% { transform: translate(0px, 0px) rotate(-113.9deg); animation-timing-function: linear; }
  26.25% { transform: translate(0px, 0px) rotate(-146.4deg); animation-timing-function: linear; }
  29.17% { transform: translate(0px, 0px) rotate(-180deg); animation-timing-function: linear; }
  32.08% { transform: translate(0px, 0px) rotate(-213.6deg); animation-timing-function: linear; }
  35% { transform: translate(0px, 0px) rotate(-246.1deg); animation-timing-function: linear; }
  37.92% { transform: translate(0px, 0px) rotate(-276.5deg); animation-timing-function: linear; }
  40.83% { transform: translate(0px, 0px) rotate(-303.8deg); animation-timing-function: linear; }
  43.75% { transform: translate(0px, 0px) rotate(-326.8deg); animation-timing-function: linear; }
  46.67% { transform: translate(0px, 0px) rotate(-344.5deg); animation-timing-function: linear; }
  49.58% { transform: translate(0px, 0px) rotate(-356deg); animation-timing-function: linear; }
  52.42% { transform: translate(0px, 0px) rotate(-360deg); animation-timing-function: steps(1, end); }
  52.5%, 100% { transform: none; }
}
@keyframes la-dices-pips-front {
  0%, 2.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.83% { stroke-width: 0; animation-timing-function: steps(1, end); }
  30% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  38.33%, 100% { stroke-width: 2; }
}
@keyframes la-dices-pips-back {
  0%, 9.17% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  17.5% { stroke-width: 0; animation-timing-function: steps(1, end); }
  37.5% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  45.83%, 100% { stroke-width: 2; }
}
@keyframes la-dices-fx-face-front {
  0%, 8.33% { opacity: 1; stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  16.67%, 21.67% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  30%, 100% { opacity: 1; stroke-width: 0; }
}
@keyframes la-dices-fx-face-back {
  0%, 15% { opacity: 1; stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  23.33%, 29.17% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  37.5%, 100% { opacity: 1; stroke-width: 0; }
}
@keyframes la-dices-hole-front {
  0%, 46.67% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.67%, 74.17% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-dices-hole-back {
  0%, 50% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65%, 74.17% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-dices-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; }
}
@keyframes la-dices-real-back {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  97.08%, 100% { opacity: 1; }
}
@keyframes la-dices-fx-back {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  97.08%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-dices .la-dices__front, .la-dices .la-dices__back, .la-dices .la-dices__pips-front, .la-dices .la-dices__pips-back, .la-dices .la-dices__fx-face-front, .la-dices .la-dices__fx-face-back, .la-dices .la-dices__hole-front, .la-dices .la-dices__hole-back, .la-dices .la-dices__fx-ink, .la-dices .la-dices__real-back, .la-dices .la-dices__fx-back { animation: none !important; } }
`

export function DicesIcon({ size = 24, animate, className, ...props }: DicesIconProps) {
  const id = `la-dices-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-dices${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-dices__front" width="12" height="12" x="2" y="10" rx="2" ry="2" fill="#000" stroke="#000" strokeWidth={5.8} />
        </mask>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-dices__hole-front" width="12" height="12" x="2" y="10" fill="#000" stroke="none" />
          <path stroke="#000" strokeWidth={2.4} d="M6 18h.01M10 14h.01" />
        </mask>
        <mask id={`${id}-front-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-dices__hole-front" width="12" height="12" x="2" y="10" fill="#fff" stroke="none" />
        </mask>
        <mask id={`${id}-back`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-dices__hole-back" fill="#000" stroke="none" d="M21.42 10.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L8.46 7.56a2.24 2.24 0 0 0 0 3l5 4.92a2.24 2.24 0 0 0 3 0z" />
          <path stroke="#000" strokeWidth={2.4} d="M15 6h.01M18 9h.01" />
        </mask>
        <mask id={`${id}-back-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-dices__hole-back" fill="#fff" stroke="none" d="M21.42 10.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L8.46 7.56a2.24 2.24 0 0 0 0 3l5 4.92a2.24 2.24 0 0 0 3 0z" />
        </mask>
      </defs>
      <path className="la-dices__real-back" d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6" />
      <g mask={`url(#${id}-behind)`}>
        <g className="la-dices__back">
          <path className="la-dices__fx-back" d="M21.42 10.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L8.46 7.56a2.24 2.24 0 0 0 0 3l5 4.92a2.24 2.24 0 0 0 3 0z" />
          <path className="la-dices__fx-face-back" d="M10.84 9.03h.01M14.94 9.03h.01M19.04 9.03h.01" />
          <g mask={`url(#${id}-back-dry)`}>
            <g className="la-dices__pips-back">
              <path d="M15 6h.01" />
              <path d="M18 9h.01" />
            </g>
          </g>
          <path className="la-dices__fx-ink" mask={`url(#${id}-back)`} fill="currentColor" stroke="none" d="M21.42 10.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L8.46 7.56a2.24 2.24 0 0 0 0 3l5 4.92a2.24 2.24 0 0 0 3 0z" />
        </g>
      </g>
      <g className="la-dices__front">
        <rect width="12" height="12" x="2" y="10" rx="2" ry="2" />
        <path className="la-dices__fx-face-front" d="M5.1 13.1h.01M10.9 13.1h.01M8 16h.01M5.1 18.9h.01M10.9 18.9h.01" />
        <g mask={`url(#${id}-front-dry)`}>
          <g className="la-dices__pips-front">
            <path d="M6 18h.01" />
            <path d="M10 14h.01" />
          </g>
        </g>
        <rect className="la-dices__fx-ink" mask={`url(#${id}-front)`} width="12" height="12" x="2" y="10" rx="2" ry="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default DicesIcon
