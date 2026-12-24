import { type SVGProps } from 'react'

export interface SlidersHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Trying another mix: the three knobs glide along their tracks to a new setting one after another, stay there for
// a beat and glide back to where they were set.
const css = `
.la-sliders-horizontal .la-sliders-horizontal__fx-track-one { opacity: 0; }
.la-sliders-horizontal .la-sliders-horizontal__fx-track-two { opacity: 0; }
.la-sliders-horizontal .la-sliders-horizontal__fx-track-three { opacity: 0; }
.la-sliders-horizontal:hover .la-sliders-horizontal__line, .la-sliders-horizontal.la-on .la-sliders-horizontal__line { animation: la-sliders-horizontal-line 1s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__knob-one, .la-sliders-horizontal.la-on .la-sliders-horizontal__knob-one { animation: la-sliders-horizontal-knob-one 1s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__fx-track-one, .la-sliders-horizontal.la-on .la-sliders-horizontal__fx-track-one { animation: la-sliders-horizontal-fx-track-one 1s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__knob-two, .la-sliders-horizontal.la-on .la-sliders-horizontal__knob-two { animation: la-sliders-horizontal-knob-two 1s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__fx-track-two, .la-sliders-horizontal.la-on .la-sliders-horizontal__fx-track-two { animation: la-sliders-horizontal-fx-track-two 1s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__knob-three, .la-sliders-horizontal.la-on .la-sliders-horizontal__knob-three { animation: la-sliders-horizontal-knob-three 1s both; }
.la-sliders-horizontal:hover .la-sliders-horizontal__fx-track-three, .la-sliders-horizontal.la-on .la-sliders-horizontal__fx-track-three { animation: la-sliders-horizontal-fx-track-three 1s both; }
@keyframes la-sliders-horizontal-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 1; }
}
@keyframes la-sliders-horizontal-knob-one {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  34%, 47% { transform: translate(-6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-sliders-horizontal-fx-track-one {
  0% { opacity: 1; stroke-dasharray: 7 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  34%, 47% { opacity: 1; stroke-dasharray: 1 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  85% { opacity: 1; stroke-dasharray: 7 4 40; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; stroke-dasharray: 7 4 40; }
}
@keyframes la-sliders-horizontal-knob-two {
  0%, 7% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  41%, 52% { transform: translate(8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-sliders-horizontal-fx-track-two {
  0% { opacity: 0; stroke-dasharray: 5 4 40; animation-timing-function: steps(1, end); }
  1%, 7% { opacity: 1; stroke-dasharray: 5 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  41%, 52% { opacity: 1; stroke-dasharray: 13 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 5 4 40; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; stroke-dasharray: 5 4 40; }
}
@keyframes la-sliders-horizontal-knob-three {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  48%, 57% { transform: translate(-8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-sliders-horizontal-fx-track-three {
  0% { opacity: 0; stroke-dasharray: 9 4 40; animation-timing-function: steps(1, end); }
  1%, 14% { opacity: 1; stroke-dasharray: 9 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  48%, 57% { opacity: 1; stroke-dasharray: 1 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95% { opacity: 1; stroke-dasharray: 9 4 40; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; stroke-dasharray: 9 4 40; }
}
@media (prefers-reduced-motion: reduce) { .la-sliders-horizontal .la-sliders-horizontal__line, .la-sliders-horizontal .la-sliders-horizontal__knob-one, .la-sliders-horizontal .la-sliders-horizontal__fx-track-one, .la-sliders-horizontal .la-sliders-horizontal__knob-two, .la-sliders-horizontal .la-sliders-horizontal__fx-track-two, .la-sliders-horizontal .la-sliders-horizontal__knob-three, .la-sliders-horizontal .la-sliders-horizontal__fx-track-three { animation: none !important; } }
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
      <path className="la-sliders-horizontal__fx-track-one" d="M3 5h18" />
      <path className="la-sliders-horizontal__knob-one" d="M14 3v4" />
      <path className="la-sliders-horizontal__fx-track-two" d="M3 12h18" />
      <path className="la-sliders-horizontal__knob-two" d="M8 10v4" />
      <path className="la-sliders-horizontal__fx-track-three" d="M3 19h18" />
      <path className="la-sliders-horizontal__knob-three" d="M16 17v4" />
    </svg>
  )
}

export default SlidersHorizontalIcon
