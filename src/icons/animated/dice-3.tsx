import { type SVGProps, useId } from 'react'

export interface Dice3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thrown: the die rolls over four times with its faces going by, hangs for a moment on its last corner and drops on
// its number (shared by dice-*). Three finger holes: the pips gather, and round them grows a bowling ball that is
// sent rolling.
const css = `
.la-dice-3 .la-dice-3__die { transform-box: view-box; transform-origin: 12px 12px; }
.la-dice-3 .la-dice-3__fx-face-a { opacity: 0; }
.la-dice-3 .la-dice-3__fx-face-b { opacity: 0; }
.la-dice-3 .la-dice-3__fx-face-c { opacity: 0; }
.la-dice-3 .la-dice-3__pip-1, .la-dice-3 .la-dice-3__pip-2, .la-dice-3 .la-dice-3__pip-3 { transform-box: fill-box; transform-origin: center; }
.la-dice-3 .la-dice-3__fx-ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-dice-3 .la-dice-3__fx-ball { opacity: 0; }
.la-dice-3:hover .la-dice-3__die, .la-dice-3.la-on .la-dice-3__die { animation: la-dice-3-roll 1.23s both; }
.la-dice-3:hover .la-dice-3__fx-face-a, .la-dice-3.la-on .la-dice-3__fx-face-a { animation: la-dice-3-face-a-show 1.23s both; }
.la-dice-3:hover .la-dice-3__fx-face-b, .la-dice-3.la-on .la-dice-3__fx-face-b { animation: la-dice-3-face-b-show 1.23s both; }
.la-dice-3:hover .la-dice-3__fx-face-c, .la-dice-3.la-on .la-dice-3__fx-face-c { animation: la-dice-3-face-c-show 1.23s both; }
.la-dice-3:hover .la-dice-3__pip-1, .la-dice-3.la-on .la-dice-3__pip-1 { animation: la-dice-3-pip-1 1.23s both; }
.la-dice-3:hover .la-dice-3__pip-2, .la-dice-3.la-on .la-dice-3__pip-2 { animation: la-dice-3-pip-2 1.23s both; }
.la-dice-3:hover .la-dice-3__pip-3, .la-dice-3.la-on .la-dice-3__pip-3 { animation: la-dice-3-pip-3 1.23s both; }
.la-dice-3:hover .la-dice-3__fx-ball, .la-dice-3.la-on .la-dice-3__fx-ball { animation: la-dice-3-bowl 1.23s both; }
@keyframes la-dice-3-roll {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  1.63% { transform: translateY(0.3px) rotate(1.06deg) scale(0.95); stroke-width: 2.1px; animation-timing-function: linear; }
  3.25% { transform: translateY(0.8px) rotate(3.9deg) scale(0.87); stroke-width: 2.31px; animation-timing-function: linear; }
  4.88% { transform: translateY(0.88px) rotate(8deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  6.5% { transform: translateY(0.03px) rotate(19.58deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  8.13% { transform: translateY(-0.74px) rotate(41.15deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  9.76% { transform: translateY(-0.18px) rotate(66.65deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  11.38% { transform: translateY(1.62px) rotate(90deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  13.01% { transform: translateY(-0.02px) rotate(110.33deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  14.63% { transform: translateY(-0.73px) rotate(130.67deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  16.26% { transform: translateY(-0.45px) rotate(150.77deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  17.89% { transform: translateY(0.74px) rotate(170.42deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  19.51% { transform: translateY(0.74px) rotate(189.67deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  21.14% { transform: translateY(-0.47px) rotate(209.65deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  22.76% { transform: translateY(-0.73px) rotate(229.46deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  24.39% { transform: translateY(-0.12px) rotate(247.84deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  26.02% { transform: translateY(1.01px) rotate(263.54deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  27.64% { transform: translateY(1.07px) rotate(275.81deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  29.27% { transform: translateY(0.21px) rotate(286.69deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  30.89% { transform: translateY(-0.33px) rotate(296.26deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  32.52% { transform: translateY(-0.61px) rotate(304.15deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  34.15% { transform: translateY(-0.73px) rotate(310deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  35.77% { transform: translateY(-0.76px) rotate(313.6deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  37.4% { transform: translateY(-0.76px) rotate(316.28deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  39.02% { transform: translateY(-0.8px) rotate(320deg) scale(0.83); stroke-width: 2.42px; animation-timing-function: linear; }
  40.65% { transform: translateY(-1.06px) rotate(329deg) scale(0.87); stroke-width: 2.31px; animation-timing-function: linear; }
  42.28% { transform: translateY(-0.98px) rotate(342.44deg) scale(0.92); stroke-width: 2.16px; animation-timing-function: linear; }
  43.9% { transform: translateY(-0.4px) rotate(354.67deg) scale(0.98); stroke-width: 2.05px; animation-timing-function: linear; }
  45.53%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-dice-3-face-a-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.37% { opacity: 1; animation-timing-function: steps(1, end); }
  14.96%, 100% { opacity: 0; }
}
@keyframes la-dice-3-face-b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.96% { opacity: 1; animation-timing-function: steps(1, end); }
  22.36%, 100% { opacity: 0; }
}
@keyframes la-dice-3-face-c-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.36% { opacity: 1; animation-timing-function: steps(1, end); }
  36.67%, 100% { opacity: 0; }
}
@keyframes la-dice-3-pip-1 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.37% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.79% { opacity: 1; transform: translate(-2.1px, 0.8px); animation-timing-function: steps(1, end); }
  61.87% { opacity: 0; transform: translate(-2.1px, 0.8px); animation-timing-function: steps(1, end); }
  86.99% { opacity: 1; transform: translate(-2.1px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.56%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-3-pip-2 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.37% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.79% { opacity: 1; transform: translate(0.6px, 0.2px); animation-timing-function: steps(1, end); }
  61.87% { opacity: 0; transform: translate(0.6px, 0.2px); animation-timing-function: steps(1, end); }
  86.99% { opacity: 1; transform: translate(0.6px, 0.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.56%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-3-pip-3 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.37% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.79% { opacity: 1; transform: translate(2.2px, -6.8px); animation-timing-function: steps(1, end); }
  61.87% { opacity: 0; transform: translate(2.2px, -6.8px); animation-timing-function: steps(1, end); }
  86.99% { opacity: 1; transform: translate(2.2px, -6.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.56%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-3-bowl {
  0% { opacity: 0; transform: rotate(0deg) scale(0.6); animation-timing-function: steps(1, end); }
  61.79% { opacity: 1; transform: rotate(0deg) scale(0.6); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  70.73% { opacity: 1; transform: rotate(50deg) scale(1); animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  78.05% { opacity: 1; transform: rotate(360deg) scale(1); animation-timing-function: linear; }
  81.3% { opacity: 1; transform: rotate(360deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.99% { opacity: 1; transform: rotate(360deg) scale(0.6); animation-timing-function: steps(1, end); }
  87.07%, 100% { opacity: 0; transform: rotate(0deg) scale(0.6); }
}
@media (prefers-reduced-motion: reduce) { .la-dice-3 .la-dice-3__die, .la-dice-3 .la-dice-3__fx-face-a, .la-dice-3 .la-dice-3__fx-face-b, .la-dice-3 .la-dice-3__fx-face-c, .la-dice-3 .la-dice-3__pip-1, .la-dice-3 .la-dice-3__pip-2, .la-dice-3 .la-dice-3__pip-3, .la-dice-3 .la-dice-3__fx-ball { animation: none !important; } }
`

export function Dice3Icon({ size = 24, animate, className, ...props }: Dice3IconProps) {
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
      className={`la-dice-3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-dice-3-holes-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path stroke="#000" strokeWidth={2.2} d="M13.9 8.8h.01M12.6 12.2h.01M10.2 9.2h.01" />
        </mask>
      </defs>
      <g className="la-dice-3__die">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <path className="la-dice-3__fx-face-a" d="M8 8h.01M16 8h.01M8 16h.01M16 16h.01" />
        <path className="la-dice-3__fx-face-b" d="M12 12h.01" />
        <path className="la-dice-3__fx-face-c" d="M8 8h.01M8 12h.01M8 16h.01M16 8h.01M16 12h.01M16 16h.01" />
        <path className="la-dice-3__pip-1" d="M16 8h.01" />
        <path className="la-dice-3__pip-2" d="M12 12h.01" />
        <path className="la-dice-3__pip-3" d="M8 16h.01" />
        <circle className="la-dice-3__fx-ball" mask={`url(#la-dice-3-holes-${uid})`} cx="12" cy="12" r="6.8" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default Dice3Icon
