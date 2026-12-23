import type { SVGProps } from 'react'

export interface QuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ponders, then gets it: the mark tilts its head slowly over its dot, then snaps upright as its hook whips straight into an
// exclamation mark and hops, "aha!", then curls back into a question.
const css = `
.la-question-mark .la-question-mark__mark { transform-box: view-box; transform-origin: 12px 20px; }
.la-question-mark .la-question-mark__fx-bang { opacity: 0; }
.la-question-mark:hover .la-question-mark__mark, .la-question-mark.la-on .la-question-mark__mark { animation: la-question-mark-ponder 1.2s both; }
.la-question-mark:hover .la-question-mark__hook, .la-question-mark.la-on .la-question-mark__hook { animation: la-question-mark-uncurl 1.2s both; }
.la-question-mark:hover .la-question-mark__fx-bang, .la-question-mark.la-on .la-question-mark__fx-bang { animation: la-question-mark-bang 1.2s both; }
@keyframes la-question-mark-ponder {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 36% { transform: rotate(-28deg); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  45% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  53% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  62%, 100% { transform: none; }
}
@keyframes la-question-mark-uncurl {
  0%, 36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  43.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: steps(1, end); }
  43.5%, 73.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: steps(1, end); }
  74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-question-mark-bang {
  0%, 43.4% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: steps(1, end); }
  43.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  51%, 66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  73.9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; }
}
@media (prefers-reduced-motion: reduce) { .la-question-mark .la-question-mark__mark, .la-question-mark .la-question-mark__hook, .la-question-mark .la-question-mark__fx-bang { animation: none !important; } }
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
        <path className="la-question-mark__fx-bang" pathLength={1} d="M12 15V4" />
        <path d="M12 20h.01" />
      </g>
    </svg>
  )
}

export default QuestionMarkIcon
