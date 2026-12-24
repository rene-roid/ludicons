import { type SVGProps, useId } from 'react'

export interface CircleSpeedLinesPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It is a bowling ball: it turns solid, finger holes and all, and comes thundering down the lane, rolling over and
// over with the air streaming off it in long lines; then it runs out of speed and is a plain ring again.
const css = `
.la-circle-speed-lines-playful .la-circle-speed-lines-playful__holes { transform-box: view-box; transform-origin: 16px 12px; }
.la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-ink { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-0a { opacity: 0; }
.la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-0b { opacity: 0; }
.la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-1a { opacity: 0; }
.la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-1b { opacity: 0; }
.la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-2a { opacity: 0; }
.la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-2b { opacity: 0; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__fx-ink, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__fx-ink { animation: la-circle-speed-lines-playful-ink 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__holes, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__holes { animation: la-circle-speed-lines-playful-roll 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__finger, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__finger { animation: la-circle-speed-lines-playful-fingers 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__line-0, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__line-0 { animation: la-circle-speed-lines-playful-line-0-hide 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__fx-air-0a, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__fx-air-0a { animation: la-circle-speed-lines-playful-air-0a-show 1.2s both, la-circle-speed-lines-playful-air-0a 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__fx-air-0b, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__fx-air-0b { animation: la-circle-speed-lines-playful-air-0b-show 1.2s both, la-circle-speed-lines-playful-air-0b 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__line-1, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__line-1 { animation: la-circle-speed-lines-playful-line-1-hide 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__fx-air-1a, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__fx-air-1a { animation: la-circle-speed-lines-playful-air-1a-show 1.2s both, la-circle-speed-lines-playful-air-1a 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__fx-air-1b, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__fx-air-1b { animation: la-circle-speed-lines-playful-air-1b-show 1.2s both, la-circle-speed-lines-playful-air-1b 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__line-2, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__line-2 { animation: la-circle-speed-lines-playful-line-2-hide 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__fx-air-2a, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__fx-air-2a { animation: la-circle-speed-lines-playful-air-2a-show 1.2s both, la-circle-speed-lines-playful-air-2a 1.2s both; }
.la-circle-speed-lines-playful:hover .la-circle-speed-lines-playful__fx-air-2b, .la-circle-speed-lines-playful.la-on .la-circle-speed-lines-playful__fx-air-2b { animation: la-circle-speed-lines-playful-air-2b-show 1.2s both, la-circle-speed-lines-playful-air-2b 1.2s both; }
@keyframes la-circle-speed-lines-playful-ink {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  3.33% { transform: scale(0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67% { transform: none; animation-timing-function: linear; }
  75% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  90%, 100% { transform: scale(0); }
}
@keyframes la-circle-speed-lines-playful-roll {
  0% { transform: rotate(-60deg); animation-timing-function: linear; }
  8.33% { transform: rotate(-60deg); animation-timing-function: cubic-bezier(.35, 0, .35, 1); }
  83.33% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  91.67%, 100% { transform: none; }
}
@keyframes la-circle-speed-lines-playful-fingers {
  0% { stroke-width: 0; animation-timing-function: linear; }
  10% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { stroke-width: 2.3; animation-timing-function: linear; }
  71.67% { stroke-width: 2.3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { stroke-width: 0; }
}
@keyframes la-circle-speed-lines-playful-line-0-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-circle-speed-lines-playful-air-0a-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  41.67%, 100% { opacity: 0; }
}
@keyframes la-circle-speed-lines-playful-air-0b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-circle-speed-lines-playful-air-0a {
  0% { stroke-dasharray: 4 40; stroke-dashoffset: -6; animation-timing-function: linear; }
  10% { stroke-dasharray: 4 40; stroke-dashoffset: -6; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  21.67% { stroke-dasharray: 4.8 40; stroke-dashoffset: -6; animation-timing-function: linear; }
  41.67%, 100% { stroke-dasharray: 0.05 40; stroke-dashoffset: -10.75; }
}
@keyframes la-circle-speed-lines-playful-air-0b {
  0% { stroke-dasharray: 0.05 40; stroke-dashoffset: -2; animation-timing-function: linear; }
  27.5% { stroke-dasharray: 0.05 40; stroke-dashoffset: -2; animation-timing-function: linear; }
  43.33% { stroke-dasharray: 7.8 40; stroke-dashoffset: -3; animation-timing-function: linear; }
  53.33% { stroke-dasharray: 5.8 40; stroke-dashoffset: -5; animation-timing-function: linear; }
  60% { stroke-dasharray: 7.3 40; stroke-dashoffset: -3.5; animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  79.58%, 100% { stroke-dasharray: 4 40; stroke-dashoffset: -6; }
}
@keyframes la-circle-speed-lines-playful-line-1-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.75% { opacity: 0; animation-timing-function: steps(1, end); }
  83.75%, 100% { opacity: 1; }
}
@keyframes la-circle-speed-lines-playful-air-1a-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.75% { opacity: 1; animation-timing-function: steps(1, end); }
  45.42%, 100% { opacity: 0; }
}
@keyframes la-circle-speed-lines-playful-air-1b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.25% { opacity: 1; animation-timing-function: steps(1, end); }
  83.75%, 100% { opacity: 0; }
}
@keyframes la-circle-speed-lines-playful-air-1a {
  0% { stroke-dasharray: 3.34 40; stroke-dashoffset: -6; animation-timing-function: linear; }
  13.75% { stroke-dasharray: 3.34 40; stroke-dashoffset: -6; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  25.42% { stroke-dasharray: 6.14 40; stroke-dashoffset: -6; animation-timing-function: linear; }
  45.42%, 100% { stroke-dasharray: 0.05 40; stroke-dashoffset: -12.09; }
}
@keyframes la-circle-speed-lines-playful-air-1b {
  0% { stroke-dasharray: 0.05 40; stroke-dashoffset: -2; animation-timing-function: linear; }
  31.25% { stroke-dasharray: 0.05 40; stroke-dashoffset: -2; animation-timing-function: linear; }
  47.08% { stroke-dasharray: 9.14 40; stroke-dashoffset: -3; animation-timing-function: linear; }
  57.08% { stroke-dasharray: 7.14 40; stroke-dashoffset: -5; animation-timing-function: linear; }
  63.75% { stroke-dasharray: 8.64 40; stroke-dashoffset: -3.5; animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  83.33%, 100% { stroke-dasharray: 3.34 40; stroke-dashoffset: -6; }
}
@keyframes la-circle-speed-lines-playful-line-2-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.5% { opacity: 0; animation-timing-function: steps(1, end); }
  87.5%, 100% { opacity: 1; }
}
@keyframes la-circle-speed-lines-playful-air-2a-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.5% { opacity: 1; animation-timing-function: steps(1, end); }
  49.17%, 100% { opacity: 0; }
}
@keyframes la-circle-speed-lines-playful-air-2b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35% { opacity: 1; animation-timing-function: steps(1, end); }
  87.5%, 100% { opacity: 0; }
}
@keyframes la-circle-speed-lines-playful-air-2a {
  0% { stroke-dasharray: 3.84 40; stroke-dashoffset: -6; animation-timing-function: linear; }
  17.5% { stroke-dasharray: 3.84 40; stroke-dashoffset: -6; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  29.17% { stroke-dasharray: 6.14 40; stroke-dashoffset: -6; animation-timing-function: linear; }
  49.17%, 100% { stroke-dasharray: 0.05 40; stroke-dashoffset: -12.09; }
}
@keyframes la-circle-speed-lines-playful-air-2b {
  0% { stroke-dasharray: 0.05 40; stroke-dashoffset: -2; animation-timing-function: linear; }
  35% { stroke-dasharray: 0.05 40; stroke-dashoffset: -2; animation-timing-function: linear; }
  50.83% { stroke-dasharray: 9.14 40; stroke-dashoffset: -3; animation-timing-function: linear; }
  60.83% { stroke-dasharray: 7.14 40; stroke-dashoffset: -5; animation-timing-function: linear; }
  67.5% { stroke-dasharray: 8.64 40; stroke-dashoffset: -3.5; animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  87.08%, 100% { stroke-dasharray: 3.84 40; stroke-dashoffset: -6; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-ink, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__holes, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__finger, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__line-0, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-0a, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-0b, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__line-1, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-1a, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-1b, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__line-2, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-2a, .la-circle-speed-lines-playful .la-circle-speed-lines-playful__fx-air-2b { animation: none !important; } }
`

export function CircleSpeedLinesPlayfulIcon({ size = 24, animate, className, ...props }: CircleSpeedLinesPlayfulIconProps) {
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
      className={`la-circle-speed-lines-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-circle-speed-lines-playful-lane-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle cx="16" cy="12" r="8.4" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-circle-speed-lines-playful-ball-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-circle-speed-lines-playful__holes" stroke="#000">
            <path className="la-circle-speed-lines-playful__finger" d="M15.2 8.2h.01M18.4 9.4h.01M15.9 11.7h.01" />
          </g>
        </mask>
      </defs>
      <path className="la-circle-speed-lines-playful__line-0" d="M6 12H2" />
      <path className="la-circle-speed-lines-playful__fx-air-0a" mask={`url(#la-circle-speed-lines-playful-lane-${uid})`} d="M12 12H-8" />
      <path className="la-circle-speed-lines-playful__fx-air-0b" mask={`url(#la-circle-speed-lines-playful-lane-${uid})`} d="M12 12H-8" />
      <path className="la-circle-speed-lines-playful__line-1" d="M7.338 17H4" />
      <path className="la-circle-speed-lines-playful__fx-air-1a" mask={`url(#la-circle-speed-lines-playful-lane-${uid})`} d="M13.34 17H-6.66" />
      <path className="la-circle-speed-lines-playful__fx-air-1b" mask={`url(#la-circle-speed-lines-playful-lane-${uid})`} d="M13.34 17H-6.66" />
      <path className="la-circle-speed-lines-playful__line-2" d="M7.338 7H3.5" />
      <path className="la-circle-speed-lines-playful__fx-air-2a" mask={`url(#la-circle-speed-lines-playful-lane-${uid})`} d="M13.34 7H-6.66" />
      <path className="la-circle-speed-lines-playful__fx-air-2b" mask={`url(#la-circle-speed-lines-playful-lane-${uid})`} d="M13.34 7H-6.66" />
      <g mask={`url(#la-circle-speed-lines-playful-ball-${uid})`}>
        <circle className="la-circle-speed-lines-playful__fx-ink" cx="16" cy="12" r="6.5" fill="currentColor" stroke="none" />
      </g>
      <circle cx="16" cy="12" r="6" />
    </svg>
  )
}

export default CircleSpeedLinesPlayfulIcon
