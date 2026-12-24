import { type SVGProps, useId } from 'react'

export interface ToothbrushSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brushing until it shines: the sparkles go out as toothpaste is squeezed along the bristles, the brush scrubs to and
// fro twice, and as the paste is used up the sparkles come out again one after another.
const css = `
.la-toothbrush-sparkles .la-toothbrush-sparkles__fx-paste { opacity: 0; }
.la-toothbrush-sparkles .la-toothbrush-sparkles__spark-1 { transform-box: view-box; transform-origin: 4px 7px; }
.la-toothbrush-sparkles .la-toothbrush-sparkles__spark-2 { transform-box: view-box; transform-origin: 9px 3px; }
.la-toothbrush-sparkles .la-toothbrush-sparkles__spark-3 { transform-box: view-box; transform-origin: 20px 17px; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__brush, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__brush { animation: la-toothbrush-sparkles-brush 1.15s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__handle, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__handle { animation: la-toothbrush-sparkles-handle 1.15s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__paste, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__paste { animation: la-toothbrush-sparkles-paste 1.15s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__fx-paste, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__fx-paste { animation: la-toothbrush-sparkles-fx-paste 1.15s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__spark-1, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__spark-1 { animation: la-toothbrush-sparkles-spark-1 1.15s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__spark-2, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__spark-2 { animation: la-toothbrush-sparkles-spark-2 1.15s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__spark-3, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__spark-3 { animation: la-toothbrush-sparkles-spark-3 1.15s both; }
@keyframes la-toothbrush-sparkles-brush {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.96% { transform: translate(-0.7px, -1.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.39% { transform: translate(-3.6px, 1.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.83% { transform: translate(-0.7px, -1.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58.26% { transform: translate(-3.6px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.52%, 100% { transform: none; }
}
@keyframes la-toothbrush-sparkles-handle {
  0%, 26.96% { stroke-dasharray: 60 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.39% { stroke-dasharray: 60 60; stroke-dashoffset: -3.68; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.83% { stroke-dasharray: 60 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58.26% { stroke-dasharray: 60 60; stroke-dashoffset: -3.68; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.52%, 100% { stroke-dasharray: 60 60; stroke-dashoffset: 0; }
}
@keyframes la-toothbrush-sparkles-paste {
  0% { transform: translate(-10.6px, 10.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.74%, 53.91% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.26% { transform: translate(9px, -9px); animation-timing-function: steps(1, end); }
  78.43%, 100% { transform: none; }
}
@keyframes la-toothbrush-sparkles-fx-paste {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  78.35%, 100% { opacity: 0; }
}
@keyframes la-toothbrush-sparkles-spark-1 {
  0%, 0.87% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.78%, 55.65% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  72.17% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.22%, 100% { transform: none; }
}
@keyframes la-toothbrush-sparkles-spark-2 {
  0%, 4.35% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.13%, 61.74% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78.26% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.3%, 100% { transform: none; }
}
@keyframes la-toothbrush-sparkles-spark-3 {
  0%, 8.7% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48%, 67.83% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  84.35% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.39%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-toothbrush-sparkles .la-toothbrush-sparkles__brush, .la-toothbrush-sparkles .la-toothbrush-sparkles__handle, .la-toothbrush-sparkles .la-toothbrush-sparkles__paste, .la-toothbrush-sparkles .la-toothbrush-sparkles__fx-paste, .la-toothbrush-sparkles .la-toothbrush-sparkles__spark-1, .la-toothbrush-sparkles .la-toothbrush-sparkles__spark-2, .la-toothbrush-sparkles .la-toothbrush-sparkles__spark-3 { animation: none !important; } }
`

export function ToothbrushSparklesIcon({ size = 24, animate, className, ...props }: ToothbrushSparklesIconProps) {
  const id = `la-toothbrush-sparkles-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-toothbrush-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-paste`}>
          <path className="la-toothbrush-sparkles__paste" d="M17-7 5.4 4.6 17 16.2 28.6 4.6z" />
        </clipPath>
      </defs>
      <g className="la-toothbrush-sparkles__spark-1">
        <path d="M4 5v4" />
        <path d="M6 7H2" />
      </g>
      <g className="la-toothbrush-sparkles__spark-2">
        <path d="M10 3H8" />
        <path d="M9 2v2" />
      </g>
      <g className="la-toothbrush-sparkles__spark-3">
        <path d="M20 15v4" />
        <path d="M22 17h-4" />
      </g>
      <g className="la-toothbrush-sparkles__brush">
        <g clipPath={`url(#${id}-paste)`}>
          <path className="la-toothbrush-sparkles__fx-paste" fill="currentColor" stroke="none" d="m22 4-7.414 7.414-2-2A2 2 0 0 1 14 6c0-.512.196-1.024.586-1.414A2 2 0 0 1 16 4a2 2 0 0 1 3.262-1.552l2.152 2.138z" />
        </g>
        <path d="M14.586 11.414 22 4" />
        <path d="M15 11a8 8 0 0 1-.429.4" />
        <path className="la-toothbrush-sparkles__handle" d="m2 22 7-7c1.857-1.857 3.714-1.99 5.571-3.6l-1.985-1.986A2 2 0 0 1 14 6a2 2 0 0 1 2-2 2 2 0 0 1 3.262-1.552l2.152 2.138" />
      </g>
    </svg>
  )
}

export default ToothbrushSparklesIcon
