import type { SVGProps } from 'react'

export interface SparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Twinkling in turn: the big sparkle turns and dwindles to a glint as the small one flares up, then the dot
// flares, and the light comes back to the big one, which turns on round and bursts open, lit solid, before it
// fades.
const css = `
.la-sparkles .la-sparkles__big { transform-box: view-box; transform-origin: 12px 12px; }
.la-sparkles .la-sparkles__small { transform-box: view-box; transform-origin: 20px 4px; }
.la-sparkles .la-sparkles__dot { transform-box: view-box; transform-origin: 4px 20px; }
.la-sparkles .la-sparkles__fx-ball { transform-box: view-box; transform-origin: 4px 20px; transform: scale(0); }
.la-sparkles .la-sparkles__fx-lit { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-sparkles:hover .la-sparkles__big, .la-sparkles.la-on .la-sparkles__big { animation: la-sparkles-big 1.2s both; }
.la-sparkles:hover .la-sparkles__small, .la-sparkles.la-on .la-sparkles__small { animation: la-sparkles-small 1.2s both; }
.la-sparkles:hover .la-sparkles__dot, .la-sparkles.la-on .la-sparkles__dot { animation: la-sparkles-dot 1.2s both; }
.la-sparkles:hover .la-sparkles__fx-ball, .la-sparkles.la-on .la-sparkles__fx-ball { animation: la-sparkles-ball 1.2s both; }
.la-sparkles:hover .la-sparkles__fx-lit, .la-sparkles.la-on .la-sparkles__fx-lit { animation: la-sparkles-lit 1.2s both; }
@keyframes la-sparkles-big {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  19%, 43% { transform: rotate(45deg) scale(.36); stroke-width: 3.6px; animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  62% { transform: rotate(90deg); stroke-width: 2px; animation-timing-function: steps(1, end); }
  62.5%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-sparkles-small {
  0%, 6% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21%, 27% { transform: translate(-2px, 2px) scale(2); stroke-width: 1.3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-sparkles-dot {
  0%, 24% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 44% { transform: translate(1.8px, -1.8px) scale(1.9); stroke-width: 1.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-sparkles-ball {
  0%, 26% { transform: scale(0); animation-timing-function: ease-out; }
  36%, 45% { transform: none; animation-timing-function: ease-in; }
  57%, 100% { transform: scale(0); }
}
@keyframes la-sparkles-lit {
  0%, 42% { transform: scale(0); animation-timing-function: steps(1, start); }
  43%, 70% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  88%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-sparkles .la-sparkles__big, .la-sparkles .la-sparkles__small, .la-sparkles .la-sparkles__dot, .la-sparkles .la-sparkles__fx-ball, .la-sparkles .la-sparkles__fx-lit { animation: none !important; } }
`

export function SparklesIcon({ size = 24, animate, className, ...props }: SparklesIconProps) {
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
      className={`la-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sparkles__big">
        <path className="la-sparkles__fx-lit" fill="currentColor" stroke="none" d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
        <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
      </g>
      <g className="la-sparkles__small">
        <path d="M20 2v4" />
        <path d="M22 4h-4" />
      </g>
      <g className="la-sparkles__dot">
        <circle className="la-sparkles__fx-ball" fill="currentColor" stroke="none" cx="4" cy="20" r="2" />
        <circle cx="4" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default SparklesIcon
