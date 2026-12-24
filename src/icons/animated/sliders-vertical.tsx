import { type SVGProps } from 'react'

export interface SlidersVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Trying another mix: the three knobs glide along their tracks to a new setting one after another, stay there for
// a beat and glide back to where they were set.
const css = `
.la-sliders-vertical .la-sliders-vertical__fx-track-one { opacity: 0; }
.la-sliders-vertical .la-sliders-vertical__fx-track-two { opacity: 0; }
.la-sliders-vertical .la-sliders-vertical__fx-track-three { opacity: 0; }
.la-sliders-vertical:hover .la-sliders-vertical__line, .la-sliders-vertical.la-on .la-sliders-vertical__line { animation: la-sliders-vertical-line 1s both; }
.la-sliders-vertical:hover .la-sliders-vertical__knob-one, .la-sliders-vertical.la-on .la-sliders-vertical__knob-one { animation: la-sliders-vertical-knob-one 1s both; }
.la-sliders-vertical:hover .la-sliders-vertical__fx-track-one, .la-sliders-vertical.la-on .la-sliders-vertical__fx-track-one { animation: la-sliders-vertical-fx-track-one 1s both; }
.la-sliders-vertical:hover .la-sliders-vertical__knob-two, .la-sliders-vertical.la-on .la-sliders-vertical__knob-two { animation: la-sliders-vertical-knob-two 1s both; }
.la-sliders-vertical:hover .la-sliders-vertical__fx-track-two, .la-sliders-vertical.la-on .la-sliders-vertical__fx-track-two { animation: la-sliders-vertical-fx-track-two 1s both; }
.la-sliders-vertical:hover .la-sliders-vertical__knob-three, .la-sliders-vertical.la-on .la-sliders-vertical__knob-three { animation: la-sliders-vertical-knob-three 1s both; }
.la-sliders-vertical:hover .la-sliders-vertical__fx-track-three, .la-sliders-vertical.la-on .la-sliders-vertical__fx-track-three { animation: la-sliders-vertical-fx-track-three 1s both; }
@keyframes la-sliders-vertical-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 1; }
}
@keyframes la-sliders-vertical-knob-one {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  34%, 47% { transform: translate(0px, -6px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-sliders-vertical-fx-track-one {
  0% { opacity: 1; stroke-dasharray: 7 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  34%, 47% { opacity: 1; stroke-dasharray: 1 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  85% { opacity: 1; stroke-dasharray: 7 4 40; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; stroke-dasharray: 7 4 40; }
}
@keyframes la-sliders-vertical-knob-two {
  0%, 7% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  41%, 52% { transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-sliders-vertical-fx-track-two {
  0% { opacity: 0; stroke-dasharray: 5 4 40; animation-timing-function: steps(1, end); }
  1%, 7% { opacity: 1; stroke-dasharray: 5 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  41%, 52% { opacity: 1; stroke-dasharray: 13 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 5 4 40; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; stroke-dasharray: 5 4 40; }
}
@keyframes la-sliders-vertical-knob-three {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  48%, 57% { transform: translate(0px, -8px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-sliders-vertical-fx-track-three {
  0% { opacity: 0; stroke-dasharray: 9 4 40; animation-timing-function: steps(1, end); }
  1%, 14% { opacity: 1; stroke-dasharray: 9 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  48%, 57% { opacity: 1; stroke-dasharray: 1 4 40; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95% { opacity: 1; stroke-dasharray: 9 4 40; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; stroke-dasharray: 9 4 40; }
}
@media (prefers-reduced-motion: reduce) { .la-sliders-vertical .la-sliders-vertical__line, .la-sliders-vertical .la-sliders-vertical__knob-one, .la-sliders-vertical .la-sliders-vertical__fx-track-one, .la-sliders-vertical .la-sliders-vertical__knob-two, .la-sliders-vertical .la-sliders-vertical__fx-track-two, .la-sliders-vertical .la-sliders-vertical__knob-three, .la-sliders-vertical .la-sliders-vertical__fx-track-three { animation: none !important; } }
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
      <path className="la-sliders-vertical__fx-track-one" d="M5 3v18" />
      <path className="la-sliders-vertical__knob-one" d="M3 14h4" />
      <path className="la-sliders-vertical__fx-track-two" d="M12 3v18" />
      <path className="la-sliders-vertical__knob-two" d="M10 8h4" />
      <path className="la-sliders-vertical__fx-track-three" d="M19 3v18" />
      <path className="la-sliders-vertical__knob-three" d="M17 16h4" />
    </svg>
  )
}

export default SlidersVerticalIcon
