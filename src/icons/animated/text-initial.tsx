import type { SVGProps } from 'react'

export interface TextInitialIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A drop cap is applied: the A starts as an ordinary letter with the text running under it, then swells to two lines tall
// and shoves both lines aside.
const css = `
.la-text-initial .la-text-initial__cap { transform-box: view-box; transform-origin: 3px 4.5px; }
.la-text-initial .la-text-initial__fx-line-1, .la-text-initial .la-text-initial__fx-line-2 { opacity: 0; }
.la-text-initial:hover .la-text-initial__cap, .la-text-initial.la-on .la-text-initial__cap { animation: la-text-initial-cap 1s both; }
.la-text-initial:hover .la-text-initial__short, .la-text-initial.la-on .la-text-initial__short { animation: la-text-initial-short 1s both; }
.la-text-initial:hover .la-text-initial__fx-line-1, .la-text-initial.la-on .la-text-initial__fx-line-1 { animation: la-text-initial-line-1 1s both; }
.la-text-initial:hover .la-text-initial__fx-line-2, .la-text-initial.la-on .la-text-initial__fx-line-2 { animation: la-text-initial-line-2 1s both; }
@keyframes la-text-initial-cap {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 56% { transform: scale(.56); stroke-width: 2.9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-text-initial-short {
  0%, 99.9% { opacity: 0; animation-timing-function: step-end; }
  100% { opacity: 1; }
}
@keyframes la-text-initial-line-1 {
  0% { opacity: 1; stroke-dasharray: .6 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 57% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75%, 99.9% { opacity: 1; stroke-dasharray: .6 3; animation-timing-function: step-end; }
  100% { opacity: 0; stroke-dasharray: .6 3; }
}
@keyframes la-text-initial-line-2 {
  0% { opacity: 1; stroke-dasharray: .333 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 54% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72%, 99.9% { opacity: 1; stroke-dasharray: .333 3; animation-timing-function: step-end; }
  100% { opacity: 0; stroke-dasharray: .333 3; }
}
@media (prefers-reduced-motion: reduce) { .la-text-initial .la-text-initial__cap, .la-text-initial .la-text-initial__short, .la-text-initial .la-text-initial__fx-line-1, .la-text-initial .la-text-initial__fx-line-2 { animation: none !important; } }
`

export function TextInitialIcon({ size = 24, animate, className, ...props }: TextInitialIconProps) {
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
      className={`la-text-initial${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-text-initial__short">
        <path d="M15 5h6" />
        <path d="M15 12h6" />
      </g>
      <path d="M3 19h18" />
      <path className="la-text-initial__fx-line-1" pathLength={1} d="M21 5H11" />
      <path className="la-text-initial__fx-line-2" pathLength={1} d="M21 12H3" />
      <g className="la-text-initial__cap">
        <path d="m3 12 3.553-7.724a.5.5 0 0 1 .894 0L11 12" />
        <path d="M3.92 10h6.16" />
      </g>
    </svg>
  )
}

export default TextInitialIcon
