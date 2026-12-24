import type { SVGProps } from 'react'

export interface Dice5IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thrown: the die rolls over four times with its faces going by, hangs for a moment on its last corner and drops on
// its number (shared by dice-*). Five points make a star: the pips rush together in the middle and burst out as one.
const css = `
.la-dice-5 .la-dice-5__die { transform-box: view-box; transform-origin: 12px 12px; }
.la-dice-5 .la-dice-5__fx-face-a { opacity: 0; }
.la-dice-5 .la-dice-5__fx-face-b { opacity: 0; }
.la-dice-5 .la-dice-5__fx-face-c { opacity: 0; }
.la-dice-5 .la-dice-5__pip-1, .la-dice-5 .la-dice-5__pip-2, .la-dice-5 .la-dice-5__pip-3, .la-dice-5 .la-dice-5__pip-4, .la-dice-5 .la-dice-5__pip-5 { transform-box: fill-box; transform-origin: center; }
.la-dice-5 .la-dice-5__fx-star { transform-box: view-box; transform-origin: 12px 12px; }
.la-dice-5 .la-dice-5__fx-star { opacity: 0; }
.la-dice-5:hover .la-dice-5__die, .la-dice-5.la-on .la-dice-5__die { animation: la-dice-5-roll 1.23s both; }
.la-dice-5:hover .la-dice-5__fx-face-a, .la-dice-5.la-on .la-dice-5__fx-face-a { animation: la-dice-5-face-a-show 1.23s both; }
.la-dice-5:hover .la-dice-5__fx-face-b, .la-dice-5.la-on .la-dice-5__fx-face-b { animation: la-dice-5-face-b-show 1.23s both; }
.la-dice-5:hover .la-dice-5__fx-face-c, .la-dice-5.la-on .la-dice-5__fx-face-c { animation: la-dice-5-face-c-show 1.23s both; }
.la-dice-5:hover .la-dice-5__pip-1, .la-dice-5.la-on .la-dice-5__pip-1 { animation: la-dice-5-pip-1 1.23s both; }
.la-dice-5:hover .la-dice-5__pip-2, .la-dice-5.la-on .la-dice-5__pip-2 { animation: la-dice-5-pip-2 1.23s both; }
.la-dice-5:hover .la-dice-5__pip-3, .la-dice-5.la-on .la-dice-5__pip-3 { animation: la-dice-5-pip-3 1.23s both; }
.la-dice-5:hover .la-dice-5__pip-4, .la-dice-5.la-on .la-dice-5__pip-4 { animation: la-dice-5-pip-4 1.23s both; }
.la-dice-5:hover .la-dice-5__pip-5, .la-dice-5.la-on .la-dice-5__pip-5 { animation: la-dice-5-pip-5 1.23s both; }
.la-dice-5:hover .la-dice-5__fx-star, .la-dice-5.la-on .la-dice-5__fx-star { animation: la-dice-5-star 1.23s both; }
@keyframes la-dice-5-roll {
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
@keyframes la-dice-5-face-a-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.37% { opacity: 1; animation-timing-function: steps(1, end); }
  14.96%, 100% { opacity: 0; }
}
@keyframes la-dice-5-face-b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.96% { opacity: 1; animation-timing-function: steps(1, end); }
  22.36%, 100% { opacity: 0; }
}
@keyframes la-dice-5-face-c-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.36% { opacity: 1; animation-timing-function: steps(1, end); }
  36.67%, 100% { opacity: 0; }
}
@keyframes la-dice-5-pip-1 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.37% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.35% { opacity: 1; transform: translate(-3.4px, 3.4px); animation-timing-function: steps(1, end); }
  59.43% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  90.24% { opacity: 1; transform: translate(-3.4px, 3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.37%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-5-pip-2 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.37% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.35% { opacity: 1; transform: translate(3.4px, 3.4px); animation-timing-function: steps(1, end); }
  59.43% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  90.24% { opacity: 1; transform: translate(3.4px, 3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.37%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-5-pip-3 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.37% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.35% { opacity: 1; transform: translate(3.4px, -3.4px); animation-timing-function: steps(1, end); }
  59.43% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  90.24% { opacity: 1; transform: translate(3.4px, -3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.37%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-5-pip-4 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.37% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.35% { opacity: 1; transform: translate(-3.4px, -3.4px); animation-timing-function: steps(1, end); }
  59.43% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  90.24% { opacity: 1; transform: translate(-3.4px, -3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.37%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-5-pip-5 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.37% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.35% { opacity: 1; transform: scale(1.6); animation-timing-function: steps(1, end); }
  59.43% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  90.24% { opacity: 1; transform: scale(1.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.37%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-5-star {
  0% { opacity: 0; transform: rotate(-144deg) scale(0.2); animation-timing-function: steps(1, end); }
  59.35% { opacity: 1; transform: rotate(-144deg) scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.36% { opacity: 1; transform: none; animation-timing-function: linear; }
  81.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.24% { opacity: 1; transform: rotate(-144deg) scale(0.2); animation-timing-function: steps(1, end); }
  90.33%, 100% { opacity: 0; transform: rotate(-144deg) scale(0.2); }
}
@media (prefers-reduced-motion: reduce) { .la-dice-5 .la-dice-5__die, .la-dice-5 .la-dice-5__fx-face-a, .la-dice-5 .la-dice-5__fx-face-b, .la-dice-5 .la-dice-5__fx-face-c, .la-dice-5 .la-dice-5__pip-1, .la-dice-5 .la-dice-5__pip-2, .la-dice-5 .la-dice-5__pip-3, .la-dice-5 .la-dice-5__pip-4, .la-dice-5 .la-dice-5__pip-5, .la-dice-5 .la-dice-5__fx-star { animation: none !important; } }
`

export function Dice5Icon({ size = 24, animate, className, ...props }: Dice5IconProps) {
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
      className={`la-dice-5${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-dice-5__die">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <path className="la-dice-5__fx-face-a" d="M8 16h.01M12 12h.01M16 8h.01" />
        <path className="la-dice-5__fx-face-b" d="M8 8h.01M8 12h.01M8 16h.01M16 8h.01M16 12h.01M16 16h.01" />
        <path className="la-dice-5__fx-face-c" d="M12 12h.01" />
        <path className="la-dice-5__pip-1" d="M16 8h.01" />
        <path className="la-dice-5__pip-2" d="M8 8h.01" />
        <path className="la-dice-5__pip-3" d="M8 16h.01" />
        <path className="la-dice-5__pip-4" d="M16 16h.01" />
        <path className="la-dice-5__pip-5" d="M12 12h.01" />
        <path className="la-dice-5__fx-star" fill="currentColor" strokeWidth={1.4} d="M12 5.8L13.7 10.05L18.28 10.36L14.76 13.3L15.88 17.74L12 15.3L8.12 17.74L9.24 13.3L5.72 10.36L10.3 10.05z" />
      </g>
    </svg>
  )
}

export default Dice5Icon
