import type { SVGProps } from 'react'

export interface CastIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Casting: the waves roll away from the sender, two fresh ones are thrown out of the corner toward the screen, and the
// video starts playing on it: a solid play triangle (__fx) lands in the middle of the screen, holds, and goes.
const css = `
.la-cast .la-cast__outer, .la-cast .la-cast__inner { transform-box: view-box; transform-origin: 1.07px 20.93px; }
.la-cast .la-cast__fx-play { opacity: 0; transform-box: view-box; transform-origin: 14.6px 10.5px; }
.la-cast:hover .la-cast__outer, .la-cast.la-on .la-cast__outer { animation: la-cast-outer 1.2s linear both; }
.la-cast:hover .la-cast__inner, .la-cast.la-on .la-cast__inner { animation: la-cast-inner 1.2s linear both; }
.la-cast:hover .la-cast__fx-play, .la-cast.la-on .la-cast__fx-play { animation: la-cast-play 1.2s both; }
@keyframes la-cast-outer {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  1.67% { opacity: 1; transform: scale(1.011); stroke-width: 1.979; stroke-dasharray: .787 2; stroke-dashoffset: -.107; }
  3.33% { opacity: 1; transform: scale(1.03); stroke-width: 1.941; stroke-dasharray: .593 2; stroke-dashoffset: -.203; }
  5% { opacity: 1; transform: scale(1.056); stroke-width: 1.895; stroke-dasharray: .4 2; stroke-dashoffset: -.3; }
  5.01%, 16.99% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  17% { opacity: 1; transform: scale(.422); stroke-width: 4.737; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  21.2% { opacity: 1; transform: scale(.646); stroke-width: 3.094; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  25.4% { opacity: 1; transform: scale(.812); stroke-width: 2.462; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  29.6% { opacity: 1; transform: scale(.923); stroke-width: 2.167; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  33.8% { opacity: 1; transform: scale(.983); stroke-width: 2.034; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  38%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-cast-inner {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  1.2% { opacity: 1; transform: scale(1.032); stroke-width: 1.938; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  2.4% { opacity: 1; transform: scale(1.091); stroke-width: 1.833; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  3.6% { opacity: 1; transform: scale(1.167); stroke-width: 1.713; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  4.8% { opacity: 1; transform: scale(1.258); stroke-width: 1.59; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  6% { opacity: 1; transform: scale(1.36); stroke-width: 1.471; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  7.2% { opacity: 1; transform: scale(1.464); stroke-width: 1.366; stroke-dasharray: .864 2; stroke-dashoffset: -.068; }
  8.4% { opacity: 1; transform: scale(1.568); stroke-width: 1.276; stroke-dasharray: .748 2; stroke-dashoffset: -.126; }
  9.6% { opacity: 1; transform: scale(1.672); stroke-width: 1.196; stroke-dasharray: .632 2; stroke-dashoffset: -.184; }
  10.8% { opacity: 1; transform: scale(1.776); stroke-width: 1.126; stroke-dasharray: .516 2; stroke-dashoffset: -.242; }
  12% { opacity: 1; transform: scale(1.88); stroke-width: 1.064; stroke-dasharray: .4 2; stroke-dashoffset: -.3; }
  12.01%, 33.99% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  34% { opacity: 1; transform: scale(.76); stroke-width: 2.632; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  38% { opacity: 1; transform: scale(.902); stroke-width: 2.218; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  42% { opacity: 1; transform: scale(.979); stroke-width: 2.044; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  46%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-cast-play {
  0%, 39.9% { opacity: 0; transform: scale(.35); }
  40% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86% { opacity: 1; transform: scale(.35); }
  86.1%, 100% { opacity: 0; transform: scale(.35); }
}
@media (prefers-reduced-motion: reduce) { .la-cast .la-cast__outer, .la-cast .la-cast__inner, .la-cast .la-cast__fx-play { animation: none !important; } }
`

export function CastIcon({ size = 24, animate, className, ...props }: CastIconProps) {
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
      className={`la-cast${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
      <path className="la-cast__outer" pathLength={1} d="M2 12a9 9 0 0 1 8 8" />
      <path className="la-cast__inner" pathLength={1} d="M2 16a5 5 0 0 1 4 4" />
      <line x1="2" x2="2.01" y1="20" y2="20" />
      <path className="la-cast__fx-play" fill="currentColor" d="M12.8 7.8v5.4l4.6-2.7z" />
    </svg>
  )
}

export default CastIcon
