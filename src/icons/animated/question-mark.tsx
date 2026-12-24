import type { SVGProps } from 'react'

export interface QuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Asking, as in circle-question-mark: the hook reels down into its dot, which swells with it, and springs back
// out in one sweep, bigger, before it settles.
const css = `
.la-question-mark .la-question-mark__mark { transform-box: view-box; transform-origin: 12px 12px; }
.la-question-mark:hover .la-question-mark__mark, .la-question-mark.la-on .la-question-mark__mark { animation: la-question-mark-mark .85s both; }
.la-question-mark:hover .la-question-mark__hook, .la-question-mark.la-on .la-question-mark__hook { animation: la-question-mark-hook .85s both; }
.la-question-mark:hover .la-question-mark__dot, .la-question-mark.la-on .la-question-mark__dot { animation: la-question-mark-dot .85s both; }
@keyframes la-question-mark-mark {
  0% { transform: none; animation-timing-function: linear; }
  28.24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.41%, 68.24% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.47%, 100% { transform: none; }
}
@keyframes la-question-mark-hook {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  23.53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  23.65% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  28.24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  58.82%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-question-mark-dot {
  0% { stroke-width: 2px; transform: none; animation-timing-function: linear; }
  10.59% { stroke-width: 2px; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.71%, 27.06% { stroke-width: 6px; transform: translateY(-4.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.88%, 100% { stroke-width: 2px; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-question-mark .la-question-mark__mark, .la-question-mark .la-question-mark__hook, .la-question-mark .la-question-mark__dot { animation: none !important; } }
`

export function QuestionMarkIcon({ size = 24, animate, className, ...props }: QuestionMarkIconProps) {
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
      className={`la-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-question-mark__mark">
        <path className="la-question-mark__hook" pathLength={1} d="M12 15c0-2.48 5-2.99 5-6.5a5 4.5 0 0 0-10 0" />
        <path className="la-question-mark__dot" d="M12 20h.01" />
      </g>
    </svg>
  )
}

export default QuestionMarkIcon
