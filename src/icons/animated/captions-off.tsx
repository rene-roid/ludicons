import { type SVGProps, useId } from 'react'

export interface CaptionsOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned off: the slash pulls back into its corner and the box and its words heal behind it, the next line is written
// word by word as in captions, and the slash comes down through it again.
const css = `
.la-captions-off .la-captions-off__fx-heal, .la-captions-off .la-captions-off__fx-whole { opacity: 0; }
.la-captions-off:hover .la-captions-off__slash, .la-captions-off.la-on .la-captions-off__slash { animation: la-captions-off-slash 1.05s both; }
.la-captions-off:hover .la-captions-off__fx-whole, .la-captions-off.la-on .la-captions-off__fx-whole { animation: la-captions-off-fx-whole 1.05s both; }
.la-captions-off:hover .la-captions-off__fx-heal, .la-captions-off.la-on .la-captions-off__fx-heal { animation: la-captions-off-fx-heal 1.05s both; }
.la-captions-off:hover .la-captions-off__text, .la-captions-off.la-on .la-captions-off__text { animation: la-captions-off-text 1.05s both; }
.la-captions-off:hover .la-captions-off__fx-whole-w1, .la-captions-off.la-on .la-captions-off__fx-whole-w1 { animation: la-captions-off-fx-whole-w1 1.05s both; }
.la-captions-off:hover .la-captions-off__fx-whole-w2, .la-captions-off.la-on .la-captions-off__fx-whole-w2 { animation: la-captions-off-fx-whole-w2 1.05s both; }
.la-captions-off:hover .la-captions-off__fx-whole-w3, .la-captions-off.la-on .la-captions-off__fx-whole-w3 { animation: la-captions-off-fx-whole-w3 1.05s both; }
.la-captions-off:hover .la-captions-off__fx-whole-w4, .la-captions-off.la-on .la-captions-off__fx-whole-w4 { animation: la-captions-off-fx-whole-w4 1.05s both; }
@keyframes la-captions-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  68.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  84.76%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-off-fx-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  84.76%, 100% { opacity: 0; }
}
@keyframes la-captions-off-fx-heal {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29%, 68.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  84.76%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-captions-off-text {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; animation-timing-function: steps(1, end); }
  68.57%, 100% { opacity: 1; }
}
@keyframes la-captions-off-fx-whole-w1 {
  0%, 13.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  22.95% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  29.52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.1%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-off-fx-whole-w2 {
  0%, 15.24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.71% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  25.81% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  37.14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-off-fx-whole-w3 {
  0%, 15.24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.71% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  25.81% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  44.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.29%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-off-fx-whole-w4 {
  0%, 17.14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  28.67% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.71%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-captions-off .la-captions-off__slash, .la-captions-off .la-captions-off__fx-whole, .la-captions-off .la-captions-off__fx-heal, .la-captions-off .la-captions-off__text, .la-captions-off .la-captions-off__fx-whole-w1, .la-captions-off .la-captions-off__fx-whole-w2, .la-captions-off .la-captions-off__fx-whole-w3, .la-captions-off .la-captions-off__fx-whole-w4 { animation: none !important; } }
`

export function CaptionsOffIcon({ size = 24, animate, className, ...props }: CaptionsOffIconProps) {
  const id = `la-captions-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-captions-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-healed`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-captions-off__fx-heal" pathLength={1} stroke="#fff" strokeWidth="8" strokeLinecap="butt" d="m2 2 20 20" />
        </mask>
        <mask id={`${id}-read`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-captions-off__fx-heal" pathLength={1} stroke="#fff" strokeWidth="44" strokeLinecap="butt" d="m2 2 20 20" />
        </mask>
      </defs>
      <path d="M10.5 5H19a2 2 0 0 1 2 2v8.5" />
      <path d="M19 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2" />
      <g className="la-captions-off__text">
        <path d="M17 11h-.5" />
        <path d="M7 11h4" />
        <path d="M7 15h2.5" />
      </g>
      <g className="la-captions-off__fx-whole">
        <g mask={`url(#${id}-healed)`}>
          <path className="la-captions-off__fx-whole-box" d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" />
        </g>
        <g mask={`url(#${id}-read)`}>
          <path className="la-captions-off__fx-whole-w1" pathLength={1} d="M7 11h4" />
          <path className="la-captions-off__fx-whole-w2" pathLength={1} d="M15 11h2" />
          <path className="la-captions-off__fx-whole-w3" pathLength={1} d="M7 15h2.5" />
          <path className="la-captions-off__fx-whole-w4" pathLength={1} d="M13.5 15H17" />
        </g>
      </g>
      <path className="la-captions-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CaptionsOffIcon
