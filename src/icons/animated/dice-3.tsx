import { type SVGProps } from 'react'

export interface Dice3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolled: the die tumbles once right over with another face showing on the way, comes to rest, and its three pips
// swell one after another, counted out (shared by dice-*).
const css = `
.la-dice-3 .la-dice-3__die { transform-box: view-box; transform-origin: 12px 12px; }
.la-dice-3 .la-dice-3__fx-face { opacity: 0; }
.la-dice-3:hover .la-dice-3__die, .la-dice-3.la-on .la-dice-3__die { animation: la-dice-3-die 1.1s both; }
.la-dice-3:hover .la-dice-3__pip-1, .la-dice-3.la-on .la-dice-3__pip-1 { animation: la-dice-3-pip-1 1.1s both; }
.la-dice-3:hover .la-dice-3__pip-2, .la-dice-3.la-on .la-dice-3__pip-2 { animation: la-dice-3-pip-2 1.1s both; }
.la-dice-3:hover .la-dice-3__pip-3, .la-dice-3.la-on .la-dice-3__pip-3 { animation: la-dice-3-pip-3 1.1s both; }
.la-dice-3:hover .la-dice-3__fx-face, .la-dice-3.la-on .la-dice-3__fx-face { animation: la-dice-3-fx-face 1.1s both; }
@keyframes la-dice-3-die {
  0% { transform: none; stroke-width: 2; animation-timing-function: linear; }
  3.03% { transform: translateY(0.34px) rotate(3.2deg) scale(0.95); stroke-width: 2.1; animation-timing-function: linear; }
  6.06% { transform: translateY(0.7px) rotate(12.3deg) scale(0.86); stroke-width: 2.32; animation-timing-function: linear; }
  9.09% { transform: translateY(0.01px) rotate(26.7deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  12.12% { transform: translateY(-0.66px) rotate(45.4deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  15.15% { transform: translateY(0.31px) rotate(67.9deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  18.18% { transform: translateY(1.21px) rotate(93.3deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  21.21% { transform: translateY(-0.25px) rotate(121deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  24.24% { transform: translateY(-0.18px) rotate(150.1deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  27.27% { transform: translateY(1.23px) rotate(180deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  30.3% { transform: translateY(-0.18px) rotate(209.9deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  33.33% { transform: translateY(-0.25px) rotate(239deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  36.36% { transform: translateY(1.21px) rotate(266.7deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  39.39% { transform: translateY(0.31px) rotate(292.1deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  42.42% { transform: translateY(-0.66px) rotate(314.6deg) scale(0.82); stroke-width: 2.43; animation-timing-function: linear; }
  45.45% { transform: translateY(0.01px) rotate(333.3deg) scale(0.833); stroke-width: 2.39; animation-timing-function: linear; }
  48.48% { transform: translateY(0.53px) rotate(347.7deg) scale(0.895); stroke-width: 2.23; animation-timing-function: linear; }
  51.52% { transform: translateY(0.23px) rotate(356.8deg) scale(0.966); stroke-width: 2.07; animation-timing-function: linear; }
  54.45% { transform: translateY(0px) rotate(360deg) scale(1); stroke-width: 2; animation-timing-function: steps(1, end); }
  54.55%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-dice-3-pip-1 {
  0%, 2.73% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  11.82% { stroke-width: 0; animation-timing-function: steps(1, end); }
  37.27% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  46.36%, 56.36% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.36% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.45%, 100% { stroke-width: 2; }
}
@keyframes la-dice-3-pip-2 {
  0%, 2.73% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  11.82% { stroke-width: 0; animation-timing-function: steps(1, end); }
  37.27% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  46.36%, 61.82% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.82% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.91%, 100% { stroke-width: 2; }
}
@keyframes la-dice-3-pip-3 {
  0%, 2.73% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  11.82% { stroke-width: 0; animation-timing-function: steps(1, end); }
  37.27% { stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  46.36%, 67.27% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.27% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { stroke-width: 2; }
}
@keyframes la-dice-3-fx-face {
  0%, 9.09% { opacity: 1; stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  18.18%, 28.18% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  38.18%, 100% { opacity: 1; stroke-width: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-dice-3 .la-dice-3__die, .la-dice-3 .la-dice-3__pip-1, .la-dice-3 .la-dice-3__pip-2, .la-dice-3 .la-dice-3__pip-3, .la-dice-3 .la-dice-3__fx-face { animation: none !important; } }
`

export function Dice3Icon({ size = 24, animate, className, ...props }: Dice3IconProps) {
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
      className={`la-dice-3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-dice-3__die">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <path className="la-dice-3__pip-1" d="M16 8h.01" />
        <path className="la-dice-3__pip-2" d="M12 12h.01" />
        <path className="la-dice-3__pip-3" d="M8 16h.01" />
        <path className="la-dice-3__fx-face" d="M16 8h.01M8 8h.01M8 16h.01M16 16h.01" />
      </g>
    </svg>
  )
}

export default Dice3Icon
