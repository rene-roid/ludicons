import type { SVGProps } from 'react'

export interface Dice4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thrown: the die rolls over four times with its faces going by, hangs for a moment on its last corner and drops on
// its number (shared by dice-*). Four is lucky: the pips open one after another into the leaves of a four-leaf
// clover.
const css = `
.la-dice-4 .la-dice-4__die { transform-box: view-box; transform-origin: 12px 12px; }
.la-dice-4 .la-dice-4__fx-face-a { opacity: 0; }
.la-dice-4 .la-dice-4__fx-face-b { opacity: 0; }
.la-dice-4 .la-dice-4__fx-face-c { opacity: 0; }
.la-dice-4 .la-dice-4__pip-1, .la-dice-4 .la-dice-4__pip-2, .la-dice-4 .la-dice-4__pip-3, .la-dice-4 .la-dice-4__pip-4 { transform-box: fill-box; transform-origin: center; }
.la-dice-4 .la-dice-4__fx-leaf-ne { opacity: 0; }
.la-dice-4 .la-dice-4__fx-leaf-ne { transform-box: view-box; transform-origin: 8px 8px; }
.la-dice-4 .la-dice-4__fx-leaf-nw { opacity: 0; }
.la-dice-4 .la-dice-4__fx-leaf-nw { transform-box: view-box; transform-origin: 8px 8px; }
.la-dice-4 .la-dice-4__fx-leaf-sw { opacity: 0; }
.la-dice-4 .la-dice-4__fx-leaf-sw { transform-box: view-box; transform-origin: 8px 8px; }
.la-dice-4 .la-dice-4__fx-leaf-se { opacity: 0; }
.la-dice-4 .la-dice-4__fx-leaf-se { transform-box: view-box; transform-origin: 8px 8px; }
.la-dice-4 .la-dice-4__fx-stem { opacity: 0; }
.la-dice-4:hover .la-dice-4__die, .la-dice-4.la-on .la-dice-4__die { animation: la-dice-4-roll 1.2s both; }
.la-dice-4:hover .la-dice-4__fx-face-a, .la-dice-4.la-on .la-dice-4__fx-face-a { animation: la-dice-4-face-a-show 1.2s both; }
.la-dice-4:hover .la-dice-4__fx-face-b, .la-dice-4.la-on .la-dice-4__fx-face-b { animation: la-dice-4-face-b-show 1.2s both; }
.la-dice-4:hover .la-dice-4__fx-face-c, .la-dice-4.la-on .la-dice-4__fx-face-c { animation: la-dice-4-face-c-show 1.2s both; }
.la-dice-4:hover .la-dice-4__pip-1, .la-dice-4.la-on .la-dice-4__pip-1 { animation: la-dice-4-pip-1 1.2s both; }
.la-dice-4:hover .la-dice-4__pip-2, .la-dice-4.la-on .la-dice-4__pip-2 { animation: la-dice-4-pip-2 1.2s both; }
.la-dice-4:hover .la-dice-4__pip-3, .la-dice-4.la-on .la-dice-4__pip-3 { animation: la-dice-4-pip-3 1.2s both; }
.la-dice-4:hover .la-dice-4__pip-4, .la-dice-4.la-on .la-dice-4__pip-4 { animation: la-dice-4-pip-4 1.2s both; }
.la-dice-4:hover .la-dice-4__fx-leaf-ne, .la-dice-4.la-on .la-dice-4__fx-leaf-ne { animation: la-dice-4-leaf-ne 1.2s both; }
.la-dice-4:hover .la-dice-4__fx-leaf-nw, .la-dice-4.la-on .la-dice-4__fx-leaf-nw { animation: la-dice-4-leaf-nw 1.2s both; }
.la-dice-4:hover .la-dice-4__fx-leaf-sw, .la-dice-4.la-on .la-dice-4__fx-leaf-sw { animation: la-dice-4-leaf-sw 1.2s both; }
.la-dice-4:hover .la-dice-4__fx-leaf-se, .la-dice-4.la-on .la-dice-4__fx-leaf-se { animation: la-dice-4-leaf-se 1.2s both; }
.la-dice-4:hover .la-dice-4__fx-stem, .la-dice-4.la-on .la-dice-4__fx-stem { animation: la-dice-4-stem 1.2s both; }
@keyframes la-dice-4-roll {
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
@keyframes la-dice-4-face-a-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.58% { opacity: 1; animation-timing-function: steps(1, end); }
  15.33%, 100% { opacity: 0; }
}
@keyframes la-dice-4-face-b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.33% { opacity: 1; animation-timing-function: steps(1, end); }
  22.92%, 100% { opacity: 0; }
}
@keyframes la-dice-4-face-c-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.92% { opacity: 1; animation-timing-function: steps(1, end); }
  37.58%, 100% { opacity: 0; }
}
@keyframes la-dice-4-pip-1 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.58% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37.58% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  54.17% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-4-pip-2 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.58% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37.58% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  57.08% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-4-pip-3 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.58% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37.58% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  60% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-4-pip-4 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.58% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37.58% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  62.92% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dice-4-leaf-ne {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  54.17% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { opacity: 1; transform: none; animation-timing-function: linear; }
  83.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.67% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  91.75%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-dice-4-leaf-nw {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  57.08% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.75% { opacity: 1; transform: none; animation-timing-function: linear; }
  83.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.67% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  91.75%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-dice-4-leaf-sw {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  83.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.67% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  91.75%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-dice-4-leaf-se {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  62.92% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.58% { opacity: 1; transform: none; animation-timing-function: linear; }
  83.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.67% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  91.75%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-dice-4-stem {
  0% { opacity: 0; stroke-dasharray: 0.05 3; animation-timing-function: steps(1, end); }
  65% { opacity: 1; stroke-dasharray: 0.05 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.17% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: linear; }
  81.67% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5% { opacity: 1; stroke-dasharray: 0.05 3; animation-timing-function: steps(1, end); }
  87.58%, 100% { opacity: 0; stroke-dasharray: 0.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-dice-4 .la-dice-4__die, .la-dice-4 .la-dice-4__fx-face-a, .la-dice-4 .la-dice-4__fx-face-b, .la-dice-4 .la-dice-4__fx-face-c, .la-dice-4 .la-dice-4__pip-1, .la-dice-4 .la-dice-4__pip-2, .la-dice-4 .la-dice-4__pip-3, .la-dice-4 .la-dice-4__pip-4, .la-dice-4 .la-dice-4__fx-leaf-ne, .la-dice-4 .la-dice-4__fx-leaf-nw, .la-dice-4 .la-dice-4__fx-leaf-sw, .la-dice-4 .la-dice-4__fx-leaf-se, .la-dice-4 .la-dice-4__fx-stem { animation: none !important; } }
`

export function Dice4Icon({ size = 24, animate, className, ...props }: Dice4IconProps) {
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
      className={`la-dice-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-dice-4__die">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <path className="la-dice-4__fx-face-a" d="M9 9h.01M15 15h.01" />
        <path className="la-dice-4__fx-face-b" d="M8 8h.01M16 8h.01M8 16h.01M16 16h.01M12 12h.01" />
        <path className="la-dice-4__fx-face-c" d="M8 16h.01M12 12h.01M16 8h.01" />
        <path className="la-dice-4__pip-1" d="M16 8h.01" />
        <path className="la-dice-4__pip-2" d="M8 8h.01" />
        <path className="la-dice-4__pip-3" d="M8 16h.01" />
        <path className="la-dice-4__pip-4" d="M16 16h.01" />
        <g transform="rotate(90 12 12)">
          <path className="la-dice-4__fx-leaf-ne" fill="currentColor" stroke="none" d="M11.5 11.5C9.6 11.4 7.3 11.3 6.1 10.1 4.9 8.9 5.1 7.4 6.1 6.6 6.5 6.2 6.9 6.1 7.3 6.2 7.4 5.7 7.5 5.3 7.9 5 8.7 4.3 10 4.5 10.7 5.5 11.5 6.8 11.5 9.3 11.5 11.5Z" />
        </g>
        <path className="la-dice-4__fx-leaf-nw" fill="currentColor" stroke="none" d="M11.5 11.5C9.6 11.4 7.3 11.3 6.1 10.1 4.9 8.9 5.1 7.4 6.1 6.6 6.5 6.2 6.9 6.1 7.3 6.2 7.4 5.7 7.5 5.3 7.9 5 8.7 4.3 10 4.5 10.7 5.5 11.5 6.8 11.5 9.3 11.5 11.5Z" />
        <g transform="rotate(270 12 12)">
          <path className="la-dice-4__fx-leaf-sw" fill="currentColor" stroke="none" d="M11.5 11.5C9.6 11.4 7.3 11.3 6.1 10.1 4.9 8.9 5.1 7.4 6.1 6.6 6.5 6.2 6.9 6.1 7.3 6.2 7.4 5.7 7.5 5.3 7.9 5 8.7 4.3 10 4.5 10.7 5.5 11.5 6.8 11.5 9.3 11.5 11.5Z" />
        </g>
        <g transform="rotate(180 12 12)">
          <path className="la-dice-4__fx-leaf-se" fill="currentColor" stroke="none" d="M11.5 11.5C9.6 11.4 7.3 11.3 6.1 10.1 4.9 8.9 5.1 7.4 6.1 6.6 6.5 6.2 6.9 6.1 7.3 6.2 7.4 5.7 7.5 5.3 7.9 5 8.7 4.3 10 4.5 10.7 5.5 11.5 6.8 11.5 9.3 11.5 11.5Z" />
        </g>
        <path className="la-dice-4__fx-stem" pathLength={1} strokeWidth={1.6} d="M12 12c0 2.6.3 4.700 1.200 6.400" />
      </g>
    </svg>
  )
}

export default Dice4Icon
