import type { SVGProps } from 'react'

export interface DraftingCompassIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Draws a circle: the compass comes in to working size, plants its needle in the middle and swings once right round
// it, the pencil leg leaving a perfect circle behind; the circle is wiped and the compass stands up again.
const css = `
.la-drafting-compass .la-drafting-compass__fx-leg, .la-drafting-compass .la-drafting-compass__fx-circle { opacity: 0; }
.la-drafting-compass .la-drafting-compass__tool { transform-box: view-box; transform-origin: 3px 21px; }
.la-drafting-compass:hover .la-drafting-compass__tool, .la-drafting-compass.la-on .la-drafting-compass__tool { animation: la-drafting-compass-tool 1.15s both; }
.la-drafting-compass:hover .la-drafting-compass__arc, .la-drafting-compass.la-on .la-drafting-compass__arc { animation: la-drafting-compass-arc-show 1.15s steps(1, end) both; }
.la-drafting-compass:hover .la-drafting-compass__fx-leg, .la-drafting-compass.la-on .la-drafting-compass__fx-leg { animation: la-drafting-compass-fx-leg-show 1.15s steps(1, end) both; }
.la-drafting-compass:hover .la-drafting-compass__fx-circle, .la-drafting-compass.la-on .la-drafting-compass__fx-circle { animation: la-drafting-compass-fx-circle-show 1.15s steps(1, end) both, la-drafting-compass-fx-circle 1.15s both; }
@keyframes la-drafting-compass-tool {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.65% { transform: translate(9px, -9px) rotate(0deg) scale(0.5); stroke-width: 4px; }
  20% { transform: translate(9px, -9px) rotate(0deg) scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { transform: translate(9px, -9px) rotate(360deg) scale(0.5); stroke-width: 4px; }
  74.78% { transform: translate(9px, -9px) rotate(360deg) scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.3% { transform: translate(0px, 0px) rotate(360deg) scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  92.17% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-drafting-compass-arc-show {
  0% { opacity: 1; }
  6.09% { opacity: 0; }
  85.65% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-drafting-compass-fx-leg-show {
  0% { opacity: 0; }
  6.09% { opacity: 1; }
  85.65% { opacity: 0; }
}
@keyframes la-drafting-compass-fx-circle-show {
  0% { opacity: 0; }
  22.78% { opacity: 1; }
  78.26% { opacity: 0; }
}
@keyframes la-drafting-compass-fx-circle {
  0% { stroke-dasharray: 1.02 2.1; stroke-dashoffset: 1.02; }
  20% { stroke-dasharray: 1.02 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { stroke-dasharray: 1.02 2.1; stroke-dashoffset: 0; }
  68.7% { stroke-dasharray: 1.02 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.7% { stroke-dasharray: 1.02 2.1; stroke-dashoffset: -1.02; }
  100% { stroke-dasharray: 1.02 2.1; stroke-dashoffset: -1.02; }
}
@media (prefers-reduced-motion: reduce) { .la-drafting-compass .la-drafting-compass__tool, .la-drafting-compass .la-drafting-compass__arc, .la-drafting-compass .la-drafting-compass__fx-leg, .la-drafting-compass .la-drafting-compass__fx-circle { animation: none !important; } }
`

export function DraftingCompassIcon({ size = 24, animate, className, ...props }: DraftingCompassIconProps) {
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
      className={`la-drafting-compass${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-drafting-compass__fx-circle" pathLength={1} d="M21 12a9 9 0 0 1-18 0a9 9 0 0 1 18 0" />
      <g className="la-drafting-compass__tool">
        <path d="m12.99 6.74 1.93 3.44" />
        <path className="la-drafting-compass__arc" d="M19.136 12a10 10 0 0 1-14.271 0" />
        <path d="m21 21-2.16-3.84" />
        <path className="la-drafting-compass__fx-leg" d="m14.92 10.18 3.92 6.98" />
        <path d="m3 21 8.02-14.26" />
        <circle cx="12" cy="5" r="2" />
      </g>
    </svg>
  )
}

export default DraftingCompassIcon
