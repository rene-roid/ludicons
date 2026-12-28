import { type SVGProps } from 'react'

export interface SparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Twinkling: the big star catches the light with a smooth quarter turn, and as it comes to rest the small
// sparkle, which had dimmed, flares and turns too, and then the little ring. The big star stays the big one all
// the way.
const css = `
.la-sparkles .la-sparkles__big { transform-box: view-box; transform-origin: 12px 12px; }
.la-sparkles .la-sparkles__small { transform-box: view-box; transform-origin: 20px 4px; }
.la-sparkles .la-sparkles__dot { transform-box: view-box; transform-origin: 4px 20px; }
.la-sparkles:hover .la-sparkles__big, .la-sparkles.la-on .la-sparkles__big { animation: la-sparkles-big 1s both; }
.la-sparkles:hover .la-sparkles__small, .la-sparkles.la-on .la-sparkles__small { animation: la-sparkles-small 1s both; }
.la-sparkles:hover .la-sparkles__dot, .la-sparkles.la-on .la-sparkles__dot { animation: la-sparkles-dot 1s both; }
@keyframes la-sparkles-big {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .75, .5); }
  28% { transform: rotate(45deg) scale(.78); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.25, .5, .4, 1); }
  56% { transform: rotate(90deg); stroke-width: 2px; animation-timing-function: steps(1, end); }
  56.5%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-sparkles-small {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24%, 34% { transform: scale(.55); stroke-width: 3px; animation-timing-function: cubic-bezier(.45, 0, .75, .5); }
  53% { transform: rotate(45deg) scale(1.36); stroke-width: 1.5px; animation-timing-function: cubic-bezier(.25, .5, .4, 1); }
  74% { transform: rotate(90deg); stroke-width: 2px; animation-timing-function: steps(1, end); }
  74.5%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-sparkles-dot {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24%, 48% { transform: scale(.55); stroke-width: 3px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70% { transform: scale(1.45); stroke-width: 1.4px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-sparkles .la-sparkles__big, .la-sparkles .la-sparkles__small, .la-sparkles .la-sparkles__dot { animation: none !important; } }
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
      <path className="la-sparkles__big" d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
      <g className="la-sparkles__small">
        <path d="M20 2v4" />
        <path d="M22 4h-4" />
      </g>
      <circle className="la-sparkles__dot" cx="4" cy="20" r="2" />
    </svg>
  )
}

export default SparklesIcon
