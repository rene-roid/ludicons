import { type SVGProps } from 'react'

export interface SlidersVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sound desk: the three faders ride the beat, the outer two up while the middle one is down and back again, then all
// of them pushed to full, the track swelling into a thick level bar below each one; then the mix slides back to where
// it was set.
const css = `
.la-sliders-vertical .la-sliders-vertical__fx-track, .la-sliders-vertical .la-sliders-vertical__fx-level { opacity: 0; }
.la-sliders-vertical:hover .la-sliders-vertical__line, .la-sliders-vertical.la-on .la-sliders-vertical__line { animation: la-sliders-vertical-line 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__fx-track, .la-sliders-vertical.la-on .la-sliders-vertical__fx-track { animation: la-sliders-vertical-prop-track 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__knob-1, .la-sliders-vertical.la-on .la-sliders-vertical__knob-1 { animation: la-sliders-vertical-knob-1 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__track-1, .la-sliders-vertical.la-on .la-sliders-vertical__track-1 { animation: la-sliders-vertical-track-1 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__level-1, .la-sliders-vertical.la-on .la-sliders-vertical__level-1 { animation: la-sliders-vertical-level-1 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__knob-2, .la-sliders-vertical.la-on .la-sliders-vertical__knob-2 { animation: la-sliders-vertical-knob-2 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__track-2, .la-sliders-vertical.la-on .la-sliders-vertical__track-2 { animation: la-sliders-vertical-track-2 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__level-2, .la-sliders-vertical.la-on .la-sliders-vertical__level-2 { animation: la-sliders-vertical-level-2 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__knob-3, .la-sliders-vertical.la-on .la-sliders-vertical__knob-3 { animation: la-sliders-vertical-knob-3 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__track-3, .la-sliders-vertical.la-on .la-sliders-vertical__track-3 { animation: la-sliders-vertical-track-3 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__level-3, .la-sliders-vertical.la-on .la-sliders-vertical__level-3 { animation: la-sliders-vertical-level-3 1.15s both; }
.la-sliders-vertical:hover .la-sliders-vertical__fx-level, .la-sliders-vertical.la-on .la-sliders-vertical__fx-level { animation: la-sliders-vertical-prop-level 1.15s both; }
@keyframes la-sliders-vertical-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.74% { opacity: 0; animation-timing-function: steps(1, end); }
  99.13% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-sliders-vertical-prop-track {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; animation-timing-function: steps(1, end); }
  99.13% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-sliders-vertical-knob-1 {
  0% { transform: none; animation-timing-function: linear; }
  3.48% { transform: translateY(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48%, 74.78% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26% { transform: translateY(0px); animation-timing-function: linear; }
  100% { transform: translateY(0px); }
}
@keyframes la-sliders-vertical-track-1 {
  0% { stroke-dasharray: 7 4 40; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 7 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 17 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { stroke-dasharray: 3 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48%, 74.78% { stroke-dasharray: 17 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26% { stroke-dasharray: 7 4 40; animation-timing-function: linear; }
  100% { stroke-dasharray: 7 4 40; }
}
@keyframes la-sliders-vertical-level-1 {
  0% { stroke-dasharray: 7 40; stroke-width: 2; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 7 40; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 13 40; stroke-width: 4.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { stroke-dasharray: 0 40; stroke-width: 4.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48%, 74.78% { stroke-dasharray: 13 40; stroke-width: 4.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26% { stroke-dasharray: 7 40; stroke-width: 2; animation-timing-function: linear; }
  100% { stroke-dasharray: 7 40; stroke-width: 2; }
}
@keyframes la-sliders-vertical-knob-2 {
  0% { transform: none; animation-timing-function: linear; }
  3.48% { transform: translateY(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translateY(8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74%, 74.78% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26% { transform: translateY(0px); animation-timing-function: linear; }
  100% { transform: translateY(0px); }
}
@keyframes la-sliders-vertical-track-2 {
  0% { stroke-dasharray: 9 4 40; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 9 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 1 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74%, 74.78% { stroke-dasharray: 13 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26% { stroke-dasharray: 9 4 40; animation-timing-function: linear; }
  100% { stroke-dasharray: 9 4 40; }
}
@keyframes la-sliders-vertical-level-2 {
  0% { stroke-dasharray: 9 40; stroke-width: 2; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 9 40; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 1 40; stroke-width: 4.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74%, 74.78% { stroke-dasharray: 13 40; stroke-width: 4.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26% { stroke-dasharray: 9 40; stroke-width: 2; animation-timing-function: linear; }
  100% { stroke-dasharray: 9 40; stroke-width: 2; }
}
@keyframes la-sliders-vertical-knob-3 {
  0% { transform: none; animation-timing-function: linear; }
  3.48% { transform: translateY(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translateY(-12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48%, 74.78% { transform: translateY(-12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26% { transform: translateY(0px); animation-timing-function: linear; }
  100% { transform: translateY(0px); }
}
@keyframes la-sliders-vertical-track-3 {
  0% { stroke-dasharray: 5 4 40; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 5 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 17 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { stroke-dasharray: 3 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48%, 74.78% { stroke-dasharray: 17 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26% { stroke-dasharray: 5 4 40; animation-timing-function: linear; }
  100% { stroke-dasharray: 5 4 40; }
}
@keyframes la-sliders-vertical-level-3 {
  0% { stroke-dasharray: 5 40; stroke-width: 2; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 5 40; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 13 40; stroke-width: 4.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { stroke-dasharray: 0 40; stroke-width: 4.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48%, 74.78% { stroke-dasharray: 13 40; stroke-width: 4.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26% { stroke-dasharray: 5 40; stroke-width: 2; animation-timing-function: linear; }
  100% { stroke-dasharray: 5 40; stroke-width: 2; }
}
@keyframes la-sliders-vertical-prop-level {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; animation-timing-function: steps(1, end); }
  99.13% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sliders-vertical .la-sliders-vertical__line, .la-sliders-vertical .la-sliders-vertical__fx-track, .la-sliders-vertical .la-sliders-vertical__knob-1, .la-sliders-vertical .la-sliders-vertical__track-1, .la-sliders-vertical .la-sliders-vertical__level-1, .la-sliders-vertical .la-sliders-vertical__knob-2, .la-sliders-vertical .la-sliders-vertical__track-2, .la-sliders-vertical .la-sliders-vertical__level-2, .la-sliders-vertical .la-sliders-vertical__knob-3, .la-sliders-vertical .la-sliders-vertical__track-3, .la-sliders-vertical .la-sliders-vertical__level-3, .la-sliders-vertical .la-sliders-vertical__fx-level { animation: none !important; } }
`

export function SlidersVerticalIcon({ size = 24, animate, className, ...props }: SlidersVerticalIconProps) {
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
      className={`la-sliders-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sliders-vertical__line">
        <path d="M12 21v-9" />
        <path d="M12 8V3" />
        <path d="M19 12V3" />
        <path d="M19 21v-5" />
        <path d="M5 10V3" />
        <path d="M5 21v-7" />
      </g>
      <g className="la-sliders-vertical__fx-track"><path className="la-sliders-vertical__fx-track-1 la-sliders-vertical__track-1" d="M5 21V3" /></g>
      <g className="la-sliders-vertical__fx-level"><path className="la-sliders-vertical__fx-level-1 la-sliders-vertical__level-1" d="M5 21V3" /></g>
      <g className="la-sliders-vertical__fx-track"><path className="la-sliders-vertical__fx-track-2 la-sliders-vertical__track-2" d="M12 21V3" /></g>
      <g className="la-sliders-vertical__fx-level"><path className="la-sliders-vertical__fx-level-2 la-sliders-vertical__level-2" d="M12 21V3" /></g>
      <g className="la-sliders-vertical__fx-track"><path className="la-sliders-vertical__fx-track-3 la-sliders-vertical__track-3" d="M19 21V3" /></g>
      <g className="la-sliders-vertical__fx-level"><path className="la-sliders-vertical__fx-level-3 la-sliders-vertical__level-3" d="M19 21V3" /></g>
      <path className="la-sliders-vertical__knob-1" d="M3 14h4" />
      <path className="la-sliders-vertical__knob-2" d="M10 8h4" />
      <path className="la-sliders-vertical__knob-3" d="M17 16h4" />
    </svg>
  )
}

export default SlidersVerticalIcon
