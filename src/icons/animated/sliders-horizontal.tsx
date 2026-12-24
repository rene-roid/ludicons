import type { SVGProps } from 'react'

export interface SlidersHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sound desk: the three faders ride the beat, the outer two up while the middle one is down and back again, then all
// of them pushed to full, the track swelling into a thick level bar behind each one; then the mix slides back to
// where it was set.
const css = `
.la-sliders-horizontal .la-sliders-horizontal__fx-track, .la-sliders-horizontal .la-sliders-horizontal__fx-level { opacity: 0; }
.la-sliders-horizontal:hover .la-sliders-horizontal__line, .la-sliders-horizontal.la-on .la-sliders-horizontal__line { animation: la-sliders-horizontal-line 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__fx-track, .la-sliders-horizontal.la-on .la-sliders-horizontal__fx-track { animation: la-sliders-horizontal-track 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__knob-1, .la-sliders-horizontal.la-on .la-sliders-horizontal__knob-1 { animation: la-sliders-horizontal-knob-1 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__track-1, .la-sliders-horizontal.la-on .la-sliders-horizontal__track-1 { animation: la-sliders-horizontal-track-1 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__level-1, .la-sliders-horizontal.la-on .la-sliders-horizontal__level-1 { animation: la-sliders-horizontal-level-1 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__knob-2, .la-sliders-horizontal.la-on .la-sliders-horizontal__knob-2 { animation: la-sliders-horizontal-knob-2 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__track-2, .la-sliders-horizontal.la-on .la-sliders-horizontal__track-2 { animation: la-sliders-horizontal-track-2 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__level-2, .la-sliders-horizontal.la-on .la-sliders-horizontal__level-2 { animation: la-sliders-horizontal-level-2 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__knob-3, .la-sliders-horizontal.la-on .la-sliders-horizontal__knob-3 { animation: la-sliders-horizontal-knob-3 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__track-3, .la-sliders-horizontal.la-on .la-sliders-horizontal__track-3 { animation: la-sliders-horizontal-track-3 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__level-3, .la-sliders-horizontal.la-on .la-sliders-horizontal__level-3 { animation: la-sliders-horizontal-level-3 1.15s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__fx-level, .la-sliders-horizontal.la-on .la-sliders-horizontal__fx-level { animation: la-sliders-horizontal-level 1.15s both; }
@keyframes la-sliders-horizontal-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.74% { opacity: 0; animation-timing-function: steps(1, end); }
  99.13%, 100% { opacity: 1; }
}
@keyframes la-sliders-horizontal-track {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; animation-timing-function: steps(1, end); }
  99.13%, 100% { opacity: 0; }
}
@keyframes la-sliders-horizontal-knob-1 {
  0% { transform: none; animation-timing-function: linear; }
  3.48% { transform: translateX(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translateX(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { transform: translateX(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.78% { transform: translateX(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26%, 100% { transform: translateX(0px); }
}
@keyframes la-sliders-horizontal-track-1 {
  0% { stroke-dasharray: 7 4 40; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 7 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 13 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { stroke-dasharray: 0 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { stroke-dasharray: 13 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.78% { stroke-dasharray: 13 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26%, 100% { stroke-dasharray: 7 4 40; }
}
@keyframes la-sliders-horizontal-level-1 {
  0% { stroke-dasharray: 7 40; stroke-width: 2; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 7 40; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 13 40; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { stroke-dasharray: 0 40; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { stroke-dasharray: 13 40; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.78% { stroke-dasharray: 13 40; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26%, 100% { stroke-dasharray: 7 40; stroke-width: 2; }
}
@keyframes la-sliders-horizontal-knob-2 {
  0% { transform: none; animation-timing-function: linear; }
  3.48% { transform: translateX(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { transform: translateX(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { transform: translateX(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.78% { transform: translateX(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26%, 100% { transform: translateX(0px); }
}
@keyframes la-sliders-horizontal-track-2 {
  0% { stroke-dasharray: 5 4 40; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 5 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 1 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { stroke-dasharray: 14 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { stroke-dasharray: 14 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.78% { stroke-dasharray: 14 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26%, 100% { stroke-dasharray: 5 4 40; }
}
@keyframes la-sliders-horizontal-level-2 {
  0% { stroke-dasharray: 5 40; stroke-width: 2; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 5 40; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 1 40; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { stroke-dasharray: 14 40; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { stroke-dasharray: 14 40; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.78% { stroke-dasharray: 14 40; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26%, 100% { stroke-dasharray: 5 40; stroke-width: 2; }
}
@keyframes la-sliders-horizontal-knob-3 {
  0% { transform: none; animation-timing-function: linear; }
  3.48% { transform: translateX(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { transform: translateX(-9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.78% { transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26%, 100% { transform: translateX(0px); }
}
@keyframes la-sliders-horizontal-track-3 {
  0% { stroke-dasharray: 9 4 40; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 9 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 13 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { stroke-dasharray: 0 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { stroke-dasharray: 13 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.78% { stroke-dasharray: 13 4 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26%, 100% { stroke-dasharray: 9 4 40; }
}
@keyframes la-sliders-horizontal-level-3 {
  0% { stroke-dasharray: 9 40; stroke-width: 2; animation-timing-function: linear; }
  3.48% { stroke-dasharray: 9 40; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 13 40; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74% { stroke-dasharray: 0 40; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48% { stroke-dasharray: 13 40; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.78% { stroke-dasharray: 13 40; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26%, 100% { stroke-dasharray: 9 40; stroke-width: 2; }
}
@keyframes la-sliders-horizontal-level {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; animation-timing-function: steps(1, end); }
  99.13%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sliders-horizontal .la-sliders-horizontal__line, .la-sliders-horizontal .la-sliders-horizontal__fx-track, .la-sliders-horizontal .la-sliders-horizontal__knob-1, .la-sliders-horizontal .la-sliders-horizontal__track-1, .la-sliders-horizontal .la-sliders-horizontal__level-1, .la-sliders-horizontal .la-sliders-horizontal__knob-2, .la-sliders-horizontal .la-sliders-horizontal__track-2, .la-sliders-horizontal .la-sliders-horizontal__level-2, .la-sliders-horizontal .la-sliders-horizontal__knob-3, .la-sliders-horizontal .la-sliders-horizontal__track-3, .la-sliders-horizontal .la-sliders-horizontal__level-3, .la-sliders-horizontal .la-sliders-horizontal__fx-level { animation: none !important; } }
`

export function SlidersHorizontalIcon({ size = 24, animate, className, ...props }: SlidersHorizontalIconProps) {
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
      className={`la-sliders-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sliders-horizontal__line">
        <path d="M10 5H3" />
        <path d="M12 19H3" />
        <path d="M21 12h-9" />
        <path d="M21 19h-5" />
        <path d="M21 5h-7" />
        <path d="M8 12H3" />
      </g>
      <g className="la-sliders-horizontal__fx-track"><path className="la-sliders-horizontal__fx-track-1 la-sliders-horizontal__track-1" d="M3 5h18" /></g>
      <g className="la-sliders-horizontal__fx-level"><path className="la-sliders-horizontal__fx-level-1 la-sliders-horizontal__level-1" d="M3 5h18" /></g>
      <g className="la-sliders-horizontal__fx-track"><path className="la-sliders-horizontal__fx-track-2 la-sliders-horizontal__track-2" d="M3 12h18" /></g>
      <g className="la-sliders-horizontal__fx-level"><path className="la-sliders-horizontal__fx-level-2 la-sliders-horizontal__level-2" d="M3 12h18" /></g>
      <g className="la-sliders-horizontal__fx-track"><path className="la-sliders-horizontal__fx-track-3 la-sliders-horizontal__track-3" d="M3 19h18" /></g>
      <g className="la-sliders-horizontal__fx-level"><path className="la-sliders-horizontal__fx-level-3 la-sliders-horizontal__level-3" d="M3 19h18" /></g>
      <path className="la-sliders-horizontal__knob-1" d="M14 3v4" />
      <path className="la-sliders-horizontal__knob-2" d="M8 10v4" />
      <path className="la-sliders-horizontal__knob-3" d="M16 17v4" />
    </svg>
  )
}

export default SlidersHorizontalIcon
