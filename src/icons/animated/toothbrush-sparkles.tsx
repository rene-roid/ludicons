import type { SVGProps } from 'react'

export interface ToothbrushSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brushing until it shines: the brush scrubs up and down and a lather of bubbles foams up where the sparkles were, then
// the bubbles pop one after another and each leaves a twinkling sparkle behind.
const css = `
.la-toothbrush-sparkles .la-toothbrush-sparkles__spark-1 { transform-box: view-box; transform-origin: 4px 7px; }
.la-toothbrush-sparkles .la-toothbrush-sparkles__spark-2 { transform-box: view-box; transform-origin: 9px 3px; }
.la-toothbrush-sparkles .la-toothbrush-sparkles__spark-3 { transform-box: view-box; transform-origin: 20px 17px; }
.la-toothbrush-sparkles .la-toothbrush-sparkles__fx-foam-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-toothbrush-sparkles .la-toothbrush-sparkles__fx-foam-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-toothbrush-sparkles .la-toothbrush-sparkles__fx-foam-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-toothbrush-sparkles .la-toothbrush-sparkles__fx-foam-4 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__brush, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__brush { animation: la-toothbrush-sparkles-brush 1.2s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__handle, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__handle { animation: la-toothbrush-sparkles-handle 1.2s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__spark-1, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__spark-1 { animation: la-toothbrush-sparkles-spark-1 1.2s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__spark-2, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__spark-2 { animation: la-toothbrush-sparkles-spark-2 1.2s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__spark-3, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__spark-3 { animation: la-toothbrush-sparkles-spark-3 1.2s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__fx-foam-1, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__fx-foam-1 { animation: la-toothbrush-sparkles-foam-1 1.2s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__fx-foam-2, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__fx-foam-2 { animation: la-toothbrush-sparkles-foam-2 1.2s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__fx-foam-3, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__fx-foam-3 { animation: la-toothbrush-sparkles-foam-3 1.2s both; }
.la-toothbrush-sparkles:hover .la-toothbrush-sparkles__fx-foam-4, .la-toothbrush-sparkles.la-on .la-toothbrush-sparkles__fx-foam-4 { animation: la-toothbrush-sparkles-foam-4 1.2s both; }
@keyframes la-toothbrush-sparkles-brush {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { transform: translate(-0.7px, -1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33% { transform: translate(-3.6px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.67% { transform: translate(-0.7px, -1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.83% { transform: translate(-3.6px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.17% { transform: translate(-0.7px, -1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5% { transform: translate(-3.6px, 1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
}
@keyframes la-toothbrush-sparkles-handle {
  0% { stroke-dasharray: 60 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.83% { stroke-dasharray: 60 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { stroke-dasharray: 60 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33% { stroke-dasharray: 60 60; stroke-dashoffset: -3.68; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.67% { stroke-dasharray: 60 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.83% { stroke-dasharray: 60 60; stroke-dashoffset: -3.68; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.17% { stroke-dasharray: 60 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5% { stroke-dasharray: 60 60; stroke-dashoffset: -3.68; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.5% { stroke-dasharray: 60 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { stroke-dasharray: 60 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
}
@keyframes la-toothbrush-sparkles-spark-1 {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  16.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  16.75% { opacity: 0; transform: rotate(-90deg) scale(.4); animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: rotate(-90deg) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.17% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.67% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-toothbrush-sparkles-spark-2 {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  21.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  21.75% { opacity: 0; transform: rotate(-90deg) scale(.4); animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; transform: rotate(-90deg) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.83% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-toothbrush-sparkles-spark-3 {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  26.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  26.75% { opacity: 0; transform: rotate(-90deg) scale(.4); animation-timing-function: steps(1, end); }
  73.33% { opacity: 1; transform: rotate(-90deg) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.5% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-toothbrush-sparkles-foam-1 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  59.92% { opacity: 1; transform: scale(1.15); animation-timing-function: steps(1, end); }
  60% { opacity: 0; transform: scale(1.15); }
  100% { opacity: 0; transform: scale(1.15); }
}
@keyframes la-toothbrush-sparkles-foam-2 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  21.67% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  66.58% { opacity: 1; transform: scale(1.15); animation-timing-function: steps(1, end); }
  66.67% { opacity: 0; transform: scale(1.15); }
  100% { opacity: 0; transform: scale(1.15); }
}
@keyframes la-toothbrush-sparkles-foam-3 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  26.67% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  73.25% { opacity: 1; transform: scale(1.15); animation-timing-function: steps(1, end); }
  73.33% { opacity: 0; transform: scale(1.15); }
  100% { opacity: 0; transform: scale(1.15); }
}
@keyframes la-toothbrush-sparkles-foam-4 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  35.83% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.83% { opacity: 1; transform: none; animation-timing-function: linear; }
  63.33% { opacity: 1; transform: scale(1.15); animation-timing-function: steps(1, end); }
  63.42% { opacity: 0; transform: scale(1.15); }
  100% { opacity: 0; transform: scale(1.15); }
}
@media (prefers-reduced-motion: reduce) { .la-toothbrush-sparkles .la-toothbrush-sparkles__brush, .la-toothbrush-sparkles .la-toothbrush-sparkles__handle, .la-toothbrush-sparkles .la-toothbrush-sparkles__spark-1, .la-toothbrush-sparkles .la-toothbrush-sparkles__spark-2, .la-toothbrush-sparkles .la-toothbrush-sparkles__spark-3, .la-toothbrush-sparkles .la-toothbrush-sparkles__fx-foam-1, .la-toothbrush-sparkles .la-toothbrush-sparkles__fx-foam-2, .la-toothbrush-sparkles .la-toothbrush-sparkles__fx-foam-3, .la-toothbrush-sparkles .la-toothbrush-sparkles__fx-foam-4 { animation: none !important; } }
`

export function ToothbrushSparklesIcon({ size = 24, animate, className, ...props }: ToothbrushSparklesIconProps) {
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
        <path d="M14.586 11.414 22 4" />
        <path d="M15 11a8 8 0 0 1-.429.4" />
        <path className="la-toothbrush-sparkles__handle" d="m2 22 7-7c1.857-1.857 3.714-1.99 5.571-3.6l-1.985-1.986A2 2 0 0 1 14 6a2 2 0 0 1 2-2 2 2 0 0 1 3.262-1.552l2.152 2.138" />
      </g>
      {/* the lather */}
      <circle className="la-toothbrush-sparkles__fx-foam-1" strokeWidth={1.5} cx="4" cy="7" r="2.3" />
      <circle className="la-toothbrush-sparkles__fx-foam-2" strokeWidth={1.4} cx="8.8" cy="3" r="1.6" />
      <circle className="la-toothbrush-sparkles__fx-foam-3" strokeWidth={1.5} cx="20" cy="17" r="2.3" />
      <circle className="la-toothbrush-sparkles__fx-foam-4" strokeWidth={1.4} cx="15.6" cy="19.4" r="1.4" />
    </svg>
  )
}

export default ToothbrushSparklesIcon
