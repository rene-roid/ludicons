import { type SVGProps, useId } from 'react'

export interface Dice6IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thrown: the die rolls over four times with its faces going by, hangs for a moment on its last corner and drops on
// its number (shared by dice-*). A six, jackpot! The die lights up like a sign: the lights chase round it and all
// six flash.
const css = `
.la-dice-6 .la-dice-6__die { transform-box: view-box; transform-origin: 12px 12px; }
.la-dice-6 .la-dice-6__fx-face-a { opacity: 0; }
.la-dice-6 .la-dice-6__fx-face-b { opacity: 0; }
.la-dice-6 .la-dice-6__fx-face-c { opacity: 0; }
.la-dice-6 .la-dice-6__pip-1 { transform-box: fill-box; transform-origin: center; }
.la-dice-6 .la-dice-6__fx-ink { opacity: 0; }
.la-dice-6 .la-dice-6__fx-lamp-1 { opacity: 0; }
.la-dice-6 .la-dice-6__fx-lamp-2 { opacity: 0; }
.la-dice-6 .la-dice-6__fx-lamp-3 { opacity: 0; }
.la-dice-6:hover .la-dice-6__die, .la-dice-6.la-on .la-dice-6__die { animation: la-dice-6-roll 1.2s both; }
.la-dice-6:hover .la-dice-6__fx-face-a, .la-dice-6.la-on .la-dice-6__fx-face-a { animation: la-dice-6-face-a-show 1.2s both; }
.la-dice-6:hover .la-dice-6__fx-face-b, .la-dice-6.la-on .la-dice-6__fx-face-b { animation: la-dice-6-face-b-show 1.2s both; }
.la-dice-6:hover .la-dice-6__fx-face-c, .la-dice-6.la-on .la-dice-6__fx-face-c { animation: la-dice-6-face-c-show 1.2s both; }
.la-dice-6:hover .la-dice-6__pip-1, .la-dice-6.la-on .la-dice-6__pip-1 { animation: la-dice-6-pip-1 1.2s both; }
.la-dice-6:hover .la-dice-6__fx-ink, .la-dice-6.la-on .la-dice-6__fx-ink { animation: la-dice-6-ink-show 1.2s both; }
.la-dice-6:hover .la-dice-6__fx-lamp-1, .la-dice-6.la-on .la-dice-6__fx-lamp-1 { animation: la-dice-6-lamp-1-show 1.2s both; }
.la-dice-6:hover .la-dice-6__fx-lamp-2, .la-dice-6.la-on .la-dice-6__fx-lamp-2 { animation: la-dice-6-lamp-2-show 1.2s both; }
.la-dice-6:hover .la-dice-6__fx-lamp-3, .la-dice-6.la-on .la-dice-6__fx-lamp-3 { animation: la-dice-6-lamp-3-show 1.2s both; }
@keyframes la-dice-6-roll {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  1.67% { transform: translateY(0.3px) rotate(1.06deg) scale(0.95); stroke-width: 2.1px; animation-timing-function: linear; }
  3.33% { transform: translateY(0.8px) rotate(3.9deg) scale(0.87); stroke-width: 2.31px; animation-timing-function: linear; }
  5% { transform: translateY(0.88px) rotate(8deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  6.67% { transform: translateY(0.03px) rotate(19.58deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  8.33% { transform: translateY(-0.74px) rotate(41.15deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  10% { transform: translateY(-0.18px) rotate(66.65deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  11.67% { transform: translateY(1.62px) rotate(90deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  13.33% { transform: translateY(-0.02px) rotate(110.33deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  15% { transform: translateY(-0.73px) rotate(130.67deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  16.67% { transform: translateY(-0.45px) rotate(150.77deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  18.33% { transform: translateY(0.74px) rotate(170.42deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  20% { transform: translateY(0.74px) rotate(189.67deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  21.67% { transform: translateY(-0.47px) rotate(209.65deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  23.33% { transform: translateY(-0.73px) rotate(229.46deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  25% { transform: translateY(-0.12px) rotate(247.84deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  26.67% { transform: translateY(1.01px) rotate(263.54deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  28.33% { transform: translateY(1.07px) rotate(275.81deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  30% { transform: translateY(0.21px) rotate(286.69deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  31.67% { transform: translateY(-0.33px) rotate(296.26deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  33.33% { transform: translateY(-0.61px) rotate(304.15deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  35% { transform: translateY(-0.73px) rotate(310deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  36.67% { transform: translateY(-0.76px) rotate(313.6deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  38.33% { transform: translateY(-0.76px) rotate(316.28deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  40% { transform: translateY(-0.8px) rotate(320deg) scale(0.83); stroke-width: 2.42px; animation-timing-function: linear; }
  41.67% { transform: translateY(-1.06px) rotate(329deg) scale(0.87); stroke-width: 2.31px; animation-timing-function: linear; }
  43.33% { transform: translateY(-0.98px) rotate(342.44deg) scale(0.92); stroke-width: 2.16px; animation-timing-function: linear; }
  45% { transform: translateY(-0.4px) rotate(354.67deg) scale(0.98); stroke-width: 2.05px; animation-timing-function: linear; }
  46.67%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-dice-6-face-a-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.58% { opacity: 1; animation-timing-function: steps(1, end); }
  15.33%, 100% { opacity: 0; }
}
@keyframes la-dice-6-face-b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.33% { opacity: 1; animation-timing-function: steps(1, end); }
  22.92%, 100% { opacity: 0; }
}
@keyframes la-dice-6-face-c-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.92% { opacity: 1; animation-timing-function: steps(1, end); }
  37.58%, 100% { opacity: 0; }
}
@keyframes la-dice-6-pip-1 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.58% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37.58% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  52.5% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-6-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  52.5% { opacity: 1; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; }
}
@keyframes la-dice-6-lamp-1-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54.17% { opacity: 1; animation-timing-function: steps(1, end); }
  58.75% { opacity: 0; animation-timing-function: steps(1, end); }
  67.92% { opacity: 1; animation-timing-function: steps(1, end); }
  72.5% { opacity: 0; animation-timing-function: steps(1, end); }
  82.5% { opacity: 1; animation-timing-function: steps(1, end); }
  87.92% { opacity: 0; animation-timing-function: steps(1, end); }
  91.25%, 100% { opacity: 1; }
}
@keyframes la-dice-6-lamp-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  58.75% { opacity: 1; animation-timing-function: steps(1, end); }
  63.33% { opacity: 0; animation-timing-function: steps(1, end); }
  72.5% { opacity: 1; animation-timing-function: steps(1, end); }
  77.08% { opacity: 0; animation-timing-function: steps(1, end); }
  82.5% { opacity: 1; animation-timing-function: steps(1, end); }
  87.92% { opacity: 0; animation-timing-function: steps(1, end); }
  91.25%, 100% { opacity: 1; }
}
@keyframes la-dice-6-lamp-3-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  63.33% { opacity: 1; animation-timing-function: steps(1, end); }
  67.92% { opacity: 0; animation-timing-function: steps(1, end); }
  77.08% { opacity: 1; animation-timing-function: steps(1, end); }
  81.67% { opacity: 0; animation-timing-function: steps(1, end); }
  82.5% { opacity: 1; animation-timing-function: steps(1, end); }
  87.92% { opacity: 0; animation-timing-function: steps(1, end); }
  91.25%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-dice-6 .la-dice-6__die, .la-dice-6 .la-dice-6__fx-face-a, .la-dice-6 .la-dice-6__fx-face-b, .la-dice-6 .la-dice-6__fx-face-c, .la-dice-6 .la-dice-6__pip-1, .la-dice-6 .la-dice-6__fx-ink, .la-dice-6 .la-dice-6__fx-lamp-1, .la-dice-6 .la-dice-6__fx-lamp-2, .la-dice-6 .la-dice-6__fx-lamp-3 { animation: none !important; } }
`

export function Dice6Icon({ size = 24, animate, className, ...props }: Dice6IconProps) {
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
      className={`la-dice-6${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-dice-6-lamps-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={3}>
            <path className="la-dice-6__fx-lamp-1" d="M8 8h.01M16 16h.01" />
            <path className="la-dice-6__fx-lamp-2" d="M16 8h.01M8 16h.01" />
            <path className="la-dice-6__fx-lamp-3" d="M16 12h.01M8 12h.01" />
          </g>
        </mask>
      </defs>
      <g className="la-dice-6__die">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <path className="la-dice-6__fx-face-a" d="M12 12h.01" />
        <path className="la-dice-6__fx-face-b" d="M8 8h.01M16 8h.01M8 16h.01M16 16h.01" />
        <path className="la-dice-6__fx-face-c" d="M9 9h.01M15 15h.01" />
        <path className="la-dice-6__pip-1" d="M16 8h.01" />
        <path className="la-dice-6__pip-1" d="M16 12h.01" />
        <path className="la-dice-6__pip-1" d="M16 16h.01" />
        <path className="la-dice-6__pip-1" d="M8 8h.01" />
        <path className="la-dice-6__pip-1" d="M8 12h.01" />
        <path className="la-dice-6__pip-1" d="M8 16h.01" />
        <g mask={`url(#la-dice-6-lamps-${uid})`}>
          <rect className="la-dice-6__fx-ink" width="18" height="18" x="3" y="3" rx="2" ry="2" fill="currentColor" />
        </g>
      </g>
    </svg>
  )
}

export default Dice6Icon
