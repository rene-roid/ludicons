import type { SVGProps } from 'react'

export interface LetterRPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// R is for run: it has two legs, after all. The R hops up on its toes and sprints on the spot, legs flying, speed
// lines streaming off its back, and pulls up in its place.
const css = `
.la-letter-r-playful .la-letter-r-playful__fx-runner { opacity: 0; }
.la-letter-r-playful .la-letter-r-playful__fx-runner-back { transform-box: view-box; transform-origin: 6px 12px; }
.la-letter-r-playful .la-letter-r-playful__fx-runner-front { transform-box: view-box; transform-origin: 10px 12px; }
.la-letter-r-playful .la-letter-r-playful__fx-wind-a { opacity: 0; }
.la-letter-r-playful .la-letter-r-playful__fx-wind-b { opacity: 0; }
.la-letter-r-playful:hover .la-letter-r-playful__letter, .la-letter-r-playful.la-on .la-letter-r-playful__letter { animation: la-letter-r-playful-letter 1.2s both; }
.la-letter-r-playful:hover .la-letter-r-playful__kick, .la-letter-r-playful.la-on .la-letter-r-playful__kick { animation: la-letter-r-playful-letter 1.2s both; }
.la-letter-r-playful:hover .la-letter-r-playful__fx-runner, .la-letter-r-playful.la-on .la-letter-r-playful__fx-runner { animation: la-letter-r-playful-runner 1.2s both; }
.la-letter-r-playful:hover .la-letter-r-playful__fx-runner-back, .la-letter-r-playful.la-on .la-letter-r-playful__fx-runner-back { animation: la-letter-r-playful-leg-a 1.2s both; }
.la-letter-r-playful:hover .la-letter-r-playful__fx-runner-front, .la-letter-r-playful.la-on .la-letter-r-playful__fx-runner-front { animation: la-letter-r-playful-leg-b 1.2s both; }
.la-letter-r-playful:hover .la-letter-r-playful__run, .la-letter-r-playful.la-on .la-letter-r-playful__run { animation: la-letter-r-playful-bob 1.2s both; }
.la-letter-r-playful:hover .la-letter-r-playful__fx-wind-a, .la-letter-r-playful.la-on .la-letter-r-playful__fx-wind-a { animation: la-letter-r-playful-wind-a 1.2s both; }
.la-letter-r-playful:hover .la-letter-r-playful__fx-wind-b, .la-letter-r-playful.la-on .la-letter-r-playful__fx-wind-b { animation: la-letter-r-playful-wind-b 1.2s both; }
@keyframes la-letter-r-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.67% { opacity: 0; animation-timing-function: steps(1, end); }
  98.33%, 100% { opacity: 1; }
}
@keyframes la-letter-r-playful-runner {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; animation-timing-function: steps(1, end); }
  98.33%, 100% { opacity: 0; }
}
@keyframes la-letter-r-playful-leg-a {
  0% { transform: none; animation-timing-function: linear; }
  5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.25% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.42% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.58% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.17% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-letter-r-playful-leg-b {
  0% { transform: none; animation-timing-function: linear; }
  5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: rotate(72deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.25% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83% { transform: rotate(72deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.42% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { transform: rotate(72deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.58% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.17% { transform: rotate(72deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-letter-r-playful-bob {
  0% { transform: none; animation-timing-function: linear; }
  5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(2.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.46% { transform: translate(2.6px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.25% { transform: translate(2.6px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.04% { transform: translate(2.6px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83% { transform: translate(2.6px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.62% { transform: translate(2.6px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.42% { transform: translate(2.6px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.21% { transform: translate(2.6px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { transform: translate(2.6px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.79% { transform: translate(2.6px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.58% { transform: translate(2.6px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.38% { transform: translate(2.6px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.17% { transform: translate(2.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-letter-r-playful-wind-a {
  0% { opacity: 0; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  30% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  30.08% { opacity: 0; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  48.33% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  48.42% { opacity: 0; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  55.83% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  66.67% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  66.75%, 100% { opacity: 0; stroke-dasharray: 3 20; stroke-dashoffset: 0; }
}
@keyframes la-letter-r-playful-wind-b {
  0% { opacity: 0; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  38.33% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  38.42% { opacity: 0; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  45.83% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  56.67% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  56.75% { opacity: 0; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.17% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  75% { opacity: 1; stroke-dasharray: 3 20; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  75.08%, 100% { opacity: 0; stroke-dasharray: 3 20; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-r-playful .la-letter-r-playful__letter, .la-letter-r-playful .la-letter-r-playful__kick, .la-letter-r-playful .la-letter-r-playful__fx-runner, .la-letter-r-playful .la-letter-r-playful__fx-runner-back, .la-letter-r-playful .la-letter-r-playful__fx-runner-front, .la-letter-r-playful .la-letter-r-playful__run, .la-letter-r-playful .la-letter-r-playful__fx-wind-a, .la-letter-r-playful .la-letter-r-playful__fx-wind-b { animation: none !important; } }
`

export function LetterRPlayfulIcon({ size = 24, animate, className, ...props }: LetterRPlayfulIconProps) {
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
      className={`la-letter-r-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-r-playful__kick" d="m10 12 8 8" />
      <path className="la-letter-r-playful__letter" d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" />
      <g className="la-letter-r-playful__fx-runner">
        <g className="la-letter-r-playful__run">
          <path className="la-letter-r-playful__fx-runner-head" d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v7" />
          <path className="la-letter-r-playful__fx-runner-back" d="M6 12v8" />
          <path className="la-letter-r-playful__fx-runner-front" d="m10 12 8 8" />
        </g>
      </g>
      <path className="la-letter-r-playful__fx-wind-a" d="M5 6.5H1.5" />
      <path className="la-letter-r-playful__fx-wind-b" d="M5 11H1.5" />
    </svg>
  )
}

export default LetterRPlayfulIcon
