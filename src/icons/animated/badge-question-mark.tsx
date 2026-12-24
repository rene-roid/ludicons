import type { SVGProps } from 'react'

export interface BadgeQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Asking: the hook of the question mark reels down into its dot, which swells with it, and springs back out in
// one sweep, bigger, before it settles in the badge.
const css = `
.la-badge-question-mark .la-badge-question-mark__mark { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-question-mark:hover .la-badge-question-mark__mark, .la-badge-question-mark.la-on .la-badge-question-mark__mark { animation: la-badge-question-mark-mark .85s both; }
.la-badge-question-mark:hover .la-badge-question-mark__hook, .la-badge-question-mark.la-on .la-badge-question-mark__hook { animation: la-badge-question-mark-hook .85s both; }
.la-badge-question-mark:hover .la-badge-question-mark__dot, .la-badge-question-mark.la-on .la-badge-question-mark__dot { animation: la-badge-question-mark-dot .85s both; }
@keyframes la-badge-question-mark-mark {
  0% { transform: none; animation-timing-function: linear; }
  28.24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.41%, 68.24% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.47%, 100% { transform: none; }
}
@keyframes la-badge-question-mark-hook {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  23.53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  23.65% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  28.24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  58.82%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-question-mark-dot {
  0% { stroke-width: 2px; transform: none; animation-timing-function: linear; }
  10.59% { stroke-width: 2px; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.71%, 27.06% { stroke-width: 5px; transform: translateY(-4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.88%, 100% { stroke-width: 2px; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-question-mark .la-badge-question-mark__mark, .la-badge-question-mark .la-badge-question-mark__hook, .la-badge-question-mark .la-badge-question-mark__dot { animation: none !important; } }
`

export function BadgeQuestionMarkIcon({ size = 24, animate, className, ...props }: BadgeQuestionMarkIconProps) {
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
      className={`la-badge-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g className="la-badge-question-mark__mark">
        <path className="la-badge-question-mark__hook" pathLength={1} d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
        <path className="la-badge-question-mark__dot" d="M12 17h.01" />
      </g>
    </svg>
  )
}

export default BadgeQuestionMarkIcon
