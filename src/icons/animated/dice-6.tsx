import { type SVGProps } from 'react'

export interface Dice6IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolled: the die tumbles once right over with another face showing on the way, comes to rest, and its six pips swell
// one after another, counted out (shared by dice-*).
const css = `
.la-dice-6 .la-dice-6__die { transform-box: view-box; transform-origin: 12px 12px; }
.la-dice-6 .la-dice-6__fx-face { opacity: 0; }
.la-dice-6:hover .la-dice-6__die, .la-dice-6.la-on .la-dice-6__die { animation: la-dice-6-die 1.2s both; }
.la-dice-6:hover .la-dice-6__pip-1, .la-dice-6.la-on .la-dice-6__pip-1 { animation: la-dice-6-pip-1 1.2s both; }
.la-dice-6:hover .la-dice-6__pip-2, .la-dice-6.la-on .la-dice-6__pip-2 { animation: la-dice-6-pip-2 1.2s both; }
.la-dice-6:hover .la-dice-6__pip-3, .la-dice-6.la-on .la-dice-6__pip-3 { animation: la-dice-6-pip-3 1.2s both; }
.la-dice-6:hover .la-dice-6__pip-4, .la-dice-6.la-on .la-dice-6__pip-4 { animation: la-dice-6-pip-4 1.2s both; }
.la-dice-6:hover .la-dice-6__pip-5, .la-dice-6.la-on .la-dice-6__pip-5 { animation: la-dice-6-pip-5 1.2s both; }
.la-dice-6:hover .la-dice-6__pip-6, .la-dice-6.la-on .la-dice-6__pip-6 { animation: la-dice-6-pip-6 1.2s both; }
.la-dice-6:hover .la-dice-6__fx-face, .la-dice-6.la-on .la-dice-6__fx-face { animation: la-dice-6-fx-face 1.2s both; }
@keyframes la-dice-6-die {
  0% { transform: none; stroke-width: 2; animation-timing-function: linear; }
  2.78% { transform: translateY(0.34px) rotate(3.2deg) scale(0.95); stroke-width: 2.1; animation-timing-function: linear; }
  5.56% { transform: translateY(0.7px) rotate(12.3deg) scale(0.86); stroke-width: 2.32; animation-timing-function: linear; }
  8.33% { transform: translateY(0.01px) rotate(26.7deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  11.11% { transform: translateY(-0.66px) rotate(45.4deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  13.89% { transform: translateY(0.31px) rotate(67.9deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  16.67% { transform: translateY(1.21px) rotate(93.3deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  19.44% { transform: translateY(-0.25px) rotate(121deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  22.22% { transform: translateY(-0.18px) rotate(150.1deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  25% { transform: translateY(1.23px) rotate(180deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  27.78% { transform: translateY(-0.18px) rotate(209.9deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  30.56% { transform: translateY(-0.25px) rotate(239deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  33.33% { transform: translateY(1.21px) rotate(266.7deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  36.11% { transform: translateY(0.31px) rotate(292.1deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  38.89% { transform: translateY(-0.66px) rotate(314.6deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  41.67% { transform: translateY(0.01px) rotate(333.3deg) scale(0.833); stroke-width: 2.39; animation-timing-function: linear; }
  44.44% { transform: translateY(0.53px) rotate(347.7deg) scale(0.895); stroke-width: 2.23; animation-timing-function: linear; }
  47.22% { transform: translateY(0.23px) rotate(356.8deg) scale(0.966); stroke-width: 2.07; animation-timing-function: linear; }
  49.92% { transform: translateY(0px) rotate(360deg) scale(1); stroke-width: 2; animation-timing-function: steps(1, end); }
  50%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-dice-6-pip-1 {
  0%, 2.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.83% { stroke-width: 0; animation-timing-function: steps(1, end); }
  34.17% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  42.5%, 55.67% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.83% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.33%, 100% { stroke-width: 2; }
}
@keyframes la-dice-6-pip-2 {
  0%, 2.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.83% { stroke-width: 0; animation-timing-function: steps(1, end); }
  34.17% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  42.5%, 63.67% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.83% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.33%, 100% { stroke-width: 2; }
}
@keyframes la-dice-6-pip-3 {
  0%, 2.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.83% { stroke-width: 0; animation-timing-function: steps(1, end); }
  34.17% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  42.5%, 71.67% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.83% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.33%, 100% { stroke-width: 2; }
}
@keyframes la-dice-6-pip-4 {
  0%, 2.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.83% { stroke-width: 0; animation-timing-function: steps(1, end); }
  34.17% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  42.5%, 51.67% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.83% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.33%, 100% { stroke-width: 2; }
}
@keyframes la-dice-6-pip-5 {
  0%, 2.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.83% { stroke-width: 0; animation-timing-function: steps(1, end); }
  34.17% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  42.5%, 59.67% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.83% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.33%, 100% { stroke-width: 2; }
}
@keyframes la-dice-6-pip-6 {
  0%, 2.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.83% { stroke-width: 0; animation-timing-function: steps(1, end); }
  34.17% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  42.5%, 67.67% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.83% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.33%, 100% { stroke-width: 2; }
}
@keyframes la-dice-6-fx-face {
  0%, 8.33% { opacity: 1; stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  16.67%, 25.83% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  35%, 100% { opacity: 1; stroke-width: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-dice-6 .la-dice-6__die, .la-dice-6 .la-dice-6__pip-1, .la-dice-6 .la-dice-6__pip-2, .la-dice-6 .la-dice-6__pip-3, .la-dice-6 .la-dice-6__pip-4, .la-dice-6 .la-dice-6__pip-5, .la-dice-6 .la-dice-6__pip-6, .la-dice-6 .la-dice-6__fx-face { animation: none !important; } }
`

export function Dice6Icon({ size = 24, animate, className, ...props }: Dice6IconProps) {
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
      className={`la-dice-6${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-dice-6__die">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <path className="la-dice-6__pip-1" d="M16 8h.01" />
        <path className="la-dice-6__pip-2" d="M16 12h.01" />
        <path className="la-dice-6__pip-3" d="M16 16h.01" />
        <path className="la-dice-6__pip-4" d="M8 8h.01" />
        <path className="la-dice-6__pip-5" d="M8 12h.01" />
        <path className="la-dice-6__pip-6" d="M8 16h.01" />
        <path className="la-dice-6__fx-face" d="M15 9h.01M9 15h.01" />
      </g>
    </svg>
  )
}

export default Dice6Icon
