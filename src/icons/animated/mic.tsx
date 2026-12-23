import type { SVGProps } from 'react'

export interface MicIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picking up a voice: sound waves run in from both sides, and with each one that reaches the mic the level inside the
// capsule jumps higher, until it is full, and then drains away.
const css = `
.la-mic .la-mic__fx-level, .la-mic .la-mic__fx-in-1l, .la-mic .la-mic__fx-in-1r, .la-mic .la-mic__fx-in-2l, .la-mic .la-mic__fx-in-2r, .la-mic .la-mic__fx-in-3l, .la-mic .la-mic__fx-in-3r { opacity: 0; }
.la-mic:hover .la-mic__fx-level, .la-mic.la-on .la-mic__fx-level { animation: la-mic-level 1.2s both; }
.la-mic:hover .la-mic__fx-in-1l, .la-mic.la-on .la-mic__fx-in-1l { animation: la-mic-in-1l 1.2s both; }
.la-mic:hover .la-mic__fx-in-1r, .la-mic.la-on .la-mic__fx-in-1r { animation: la-mic-in-1r 1.2s both; }
.la-mic:hover .la-mic__fx-in-2l, .la-mic.la-on .la-mic__fx-in-2l { animation: la-mic-in-2l 1.2s both; }
.la-mic:hover .la-mic__fx-in-2r, .la-mic.la-on .la-mic__fx-in-2r { animation: la-mic-in-2r 1.2s both; }
.la-mic:hover .la-mic__fx-in-3l, .la-mic.la-on .la-mic__fx-in-3l { animation: la-mic-in-3l 1.2s both; }
.la-mic:hover .la-mic__fx-in-3r, .la-mic.la-on .la-mic__fx-in-3r { animation: la-mic-in-3r 1.2s both; }
@keyframes la-mic-level {
  0% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: 0.01 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; stroke-dasharray: 0.3 2; animation-timing-function: steps(1, end); }
  39% { opacity: 1; stroke-dasharray: 0.3 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46% { opacity: 1; stroke-dasharray: 0.65 2; animation-timing-function: steps(1, end); }
  55% { opacity: 1; stroke-dasharray: 0.65 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  72% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: .01 2; }
}
@keyframes la-mic-in-1l {
  0% { opacity: 0; transform: translate(-2.9px, 0px); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translate(-2.9px, 0px); animation-timing-function: linear; }
  24% { opacity: 1; transform: translate(1.6px, 0px); animation-timing-function: steps(1, end); }
  24.1%, 100% { opacity: 0; transform: translate(1.6px, 0px); }
}
@keyframes la-mic-in-1r {
  0% { opacity: 0; transform: translate(2.9px, 0px); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translate(2.9px, 0px); animation-timing-function: linear; }
  24% { opacity: 1; transform: translate(-1.6px, 0px); animation-timing-function: steps(1, end); }
  24.1%, 100% { opacity: 0; transform: translate(-1.6px, 0px); }
}
@keyframes la-mic-in-2l {
  0% { opacity: 0; transform: translate(-2.9px, 0px); animation-timing-function: steps(1, end); }
  19% { opacity: 1; transform: translate(-2.9px, 0px); animation-timing-function: linear; }
  40% { opacity: 1; transform: translate(1.6px, 0px); animation-timing-function: steps(1, end); }
  40.1%, 100% { opacity: 0; transform: translate(1.6px, 0px); }
}
@keyframes la-mic-in-2r {
  0% { opacity: 0; transform: translate(2.9px, 0px); animation-timing-function: steps(1, end); }
  19% { opacity: 1; transform: translate(2.9px, 0px); animation-timing-function: linear; }
  40% { opacity: 1; transform: translate(-1.6px, 0px); animation-timing-function: steps(1, end); }
  40.1%, 100% { opacity: 0; transform: translate(-1.6px, 0px); }
}
@keyframes la-mic-in-3l {
  0% { opacity: 0; transform: translate(-2.9px, 0px); animation-timing-function: steps(1, end); }
  35% { opacity: 1; transform: translate(-2.9px, 0px); animation-timing-function: linear; }
  56% { opacity: 1; transform: translate(1.6px, 0px); animation-timing-function: steps(1, end); }
  56.1%, 100% { opacity: 0; transform: translate(1.6px, 0px); }
}
@keyframes la-mic-in-3r {
  0% { opacity: 0; transform: translate(2.9px, 0px); animation-timing-function: steps(1, end); }
  35% { opacity: 1; transform: translate(2.9px, 0px); animation-timing-function: linear; }
  56% { opacity: 1; transform: translate(-1.6px, 0px); animation-timing-function: steps(1, end); }
  56.1%, 100% { opacity: 0; transform: translate(-1.6px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-mic .la-mic__fx-level, .la-mic .la-mic__fx-in-1l, .la-mic .la-mic__fx-in-1r, .la-mic .la-mic__fx-in-2l, .la-mic .la-mic__fx-in-2r, .la-mic .la-mic__fx-in-3l, .la-mic .la-mic__fx-in-3r { animation: none !important; } }
`

export function MicIcon({ size = 24, animate, className, ...props }: MicIconProps) {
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
      className={`la-mic${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 19v3" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <rect x="9" y="2" width="6" height="13" rx="3" />
      <path className="la-mic__fx-level" pathLength={1} strokeWidth={5} d="M12 12V5" />
      <path className="la-mic__fx-in-1l" d="M3.6 1.6a5 5 0 0 1 0 5.4" />
      <path className="la-mic__fx-in-1r" d="M20.4 1.6a5 5 0 0 0 0 5.4" />
      <path className="la-mic__fx-in-2l" d="M3.6 1.6a5 5 0 0 1 0 5.4" />
      <path className="la-mic__fx-in-2r" d="M20.4 1.6a5 5 0 0 0 0 5.4" />
      <path className="la-mic__fx-in-3l" d="M3.6 1.6a5 5 0 0 1 0 5.4" />
      <path className="la-mic__fx-in-3r" d="M20.4 1.6a5 5 0 0 0 0 5.4" />
    </svg>
  )
}

export default MicIcon
