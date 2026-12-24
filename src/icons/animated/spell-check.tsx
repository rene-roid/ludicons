import { type SVGProps } from 'react'

export interface SpellCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spelling corrected: the letter topples over into a typo, upside down, and gets a wavy line scribbled under it; it
// turns itself the right way up, the line goes, and it earns its tick.
const css = `
.la-spell-check .la-spell-check__fx-line, .la-spell-check .la-spell-check__fx-leg { opacity: 0; }
.la-spell-check .la-spell-check__letter { transform-box: view-box; transform-origin: 10px 10px; }
.la-spell-check:hover .la-spell-check__letter, .la-spell-check.la-on .la-spell-check__letter { animation: la-spell-check-letter 1.16s both; }
.la-spell-check:hover .la-spell-check__jolt, .la-spell-check.la-on .la-spell-check__jolt { animation: la-spell-check-jolt 1.16s both; }
.la-spell-check:hover .la-spell-check__fx-leg, .la-spell-check.la-on .la-spell-check__fx-leg { animation: la-spell-check-prop-leg 1.16s both; }
.la-spell-check:hover .la-spell-check__tick, .la-spell-check.la-on .la-spell-check__tick { animation: la-spell-check-tick 1.16s both; }
.la-spell-check:hover .la-spell-check__fx-line, .la-spell-check.la-on .la-spell-check__fx-line { animation: la-spell-check-prop-line 1.16s both; }
@keyframes la-spell-check-letter {
  0% { transform: none; animation-timing-function: linear; }
  7.76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.86% { transform: rotate(180deg); animation-timing-function: linear; }
  52.59% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.69% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  70.78%, 100% { transform: none; }
}
@keyframes la-spell-check-jolt {
  0% { transform: none; animation-timing-function: linear; }
  76.72% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.17% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.66%, 100% { transform: none; }
}
@keyframes la-spell-check-prop-leg {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.62% { opacity: 1; animation-timing-function: steps(1, end); }
  70.26% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-spell-check-tick {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.48% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  9.57% { opacity: 0; stroke-dasharray: 0.12 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  71.55% { opacity: 1; stroke-dasharray: 0.12 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.76% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-spell-check-prop-line {
  0% { opacity: 0; stroke-dasharray: 0.04 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26.72% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  43.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  51.72% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.07% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  62.16% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; }
}
@media (prefers-reduced-motion: reduce) { .la-spell-check .la-spell-check__letter, .la-spell-check .la-spell-check__jolt, .la-spell-check .la-spell-check__fx-leg, .la-spell-check .la-spell-check__tick, .la-spell-check .la-spell-check__fx-line { animation: none !important; } }
`

export function SpellCheckIcon({ size = 24, animate, className, ...props }: SpellCheckIconProps) {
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
      className={`la-spell-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-spell-check__jolt">
        <g className="la-spell-check__letter">
          <path d="m4 16 6-12 5.115 10.23" />
          <path d="M6 12h8" />
          <path className="la-spell-check__fx-leg" d="M15.115 14.23 16 16" />
        </g>
      </g>
      <g transform="translate(-2)">
        <path className="la-spell-check__fx-line" pathLength={1} d="M4 21c1.1 0 1.1-1 2.3-1s1.1 1 2.3 1c1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1" />
      </g>
      <path className="la-spell-check__tick" pathLength={1} d="m20 15-5.5 5.5L12 18" />
    </svg>
  )
}

export default SpellCheckIcon
