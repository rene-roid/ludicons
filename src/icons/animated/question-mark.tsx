import type { SVGProps } from 'react'

export interface QuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Asking: the ink of the hook runs down its tail and into the dot, which swells with it, while the next question is written in right
// behind it from the top.
const css = `
.la-question-mark .la-question-mark__dot { transform-box: view-box; transform-origin: 12px 20px; }
.la-question-mark:hover .la-question-mark__hook, .la-question-mark.la-on .la-question-mark__hook { animation: la-question-mark-hook 0.9s both; }
.la-question-mark:hover .la-question-mark__dot, .la-question-mark.la-on .la-question-mark__dot { animation: la-question-mark-dot 0.9s both; }
@keyframes la-question-mark-hook {
  0% { stroke-dasharray: 1.05 0.45; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  80%, 100% { stroke-dasharray: 1.05 0.45; stroke-dashoffset: 1.5; }
}
@keyframes la-question-mark-dot {
  0% { transform: none; animation-timing-function: steps(1, end); }
  14.44% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.22%, 48.89% { transform: scale(2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-question-mark .la-question-mark__hook, .la-question-mark .la-question-mark__dot { animation: none !important; } }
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
      <path className="la-question-mark__hook" pathLength={1} d="M12 15c0-2.48 5-2.99 5-6.5a5 4.5 0 0 0-10 0" />
      <path className="la-question-mark__dot" d="M12 20h.01" />
    </svg>
  )
}

export default QuestionMarkIcon
