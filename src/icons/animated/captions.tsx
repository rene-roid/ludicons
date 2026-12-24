import { type SVGProps } from 'react'

export interface CaptionsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The next line is spoken: the words are wiped away from left to right, and new ones are written in their place, word
// by word.
const css = `
.la-captions .la-captions__fx-w1, .la-captions .la-captions__fx-w2, .la-captions .la-captions__fx-w3, .la-captions .la-captions__fx-w4 { opacity: 0; }
.la-captions:hover .la-captions__text, .la-captions.la-on .la-captions__text { animation: la-captions-text 0.9s both; }
.la-captions:hover .la-captions__fx-w1, .la-captions.la-on .la-captions__fx-w1 { animation: la-captions-fx-w1 0.9s both; }
.la-captions:hover .la-captions__fx-w2, .la-captions.la-on .la-captions__fx-w2 { animation: la-captions-fx-w2 0.9s both; }
.la-captions:hover .la-captions__fx-w3, .la-captions.la-on .la-captions__fx-w3 { animation: la-captions-fx-w3 0.9s both; }
.la-captions:hover .la-captions__fx-w4, .la-captions.la-on .la-captions__fx-w4 { animation: la-captions-fx-w4 0.9s both; }
@keyframes la-captions-text {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 1; }
}
@keyframes la-captions-fx-w1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  16.78% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  31.11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.22%, 95.44% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-fx-w2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  23.44% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  41.11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.78%, 95.44% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-fx-w3 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  21.22% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  56.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.33%, 95.44% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-fx-w4 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  27.89% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  73.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 95.44% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-captions .la-captions__text, .la-captions .la-captions__fx-w1, .la-captions .la-captions__fx-w2, .la-captions .la-captions__fx-w3, .la-captions .la-captions__fx-w4 { animation: none !important; } }
`

export function CaptionsIcon({ size = 24, animate, className, ...props }: CaptionsIconProps) {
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
      className={`la-captions${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="14" x="3" y="5" rx="2" ry="2" />
      <path className="la-captions__text" d="M7 15h4m4 0h2M7 11h2m4 0h4" />
      <path className="la-captions__fx-w1" pathLength={1} d="M7 11h2" />
      <path className="la-captions__fx-w2" pathLength={1} d="M13 11h4" />
      <path className="la-captions__fx-w3" pathLength={1} d="M7 15h4" />
      <path className="la-captions__fx-w4" pathLength={1} d="M15 15h2" />
    </svg>
  )
}

export default CaptionsIcon
