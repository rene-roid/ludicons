import type { SVGProps } from 'react'

export interface UserRoundQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Who is it? The person fades to a dashed outline that turns slowly round the head while the question mark is written again
// from the top; then the dashes close up into a person.
const css = `
.la-user-round-question-mark:hover .la-user-round-question-mark__hook, .la-user-round-question-mark.la-on .la-user-round-question-mark__hook { animation: la-user-round-question-mark-hook 1.05s both; }
.la-user-round-question-mark:hover .la-user-round-question-mark__shoulders, .la-user-round-question-mark.la-on .la-user-round-question-mark__shoulders { animation: la-user-round-question-mark-shoulders 1.05s both; }
.la-user-round-question-mark:hover .la-user-round-question-mark__head, .la-user-round-question-mark.la-on .la-user-round-question-mark__head { animation: la-user-round-question-mark-head 1.05s both; }
@keyframes la-user-round-question-mark-hook {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  16.29% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  21.9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-question-mark-shoulders {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  3.81% { stroke-width: 2; stroke-dasharray: 5.233 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 62.86% { stroke-width: 1.4; stroke-dasharray: 1.5 3.733; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19% { stroke-width: 2; stroke-dasharray: 5.233 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  96.29%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-round-question-mark-head {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  3.81% { stroke-width: 2; stroke-dasharray: 5.236 0; stroke-dashoffset: -1.309; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05% { stroke-width: 1.4; stroke-dasharray: 1.4 3.836; stroke-dashoffset: -3.227; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62.86% { stroke-width: 1.4; stroke-dasharray: 1.4 3.836; stroke-dashoffset: -8.463; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19% { stroke-width: 2; stroke-dasharray: 5.236 0; stroke-dashoffset: -6.545; animation-timing-function: steps(1, end); }
  96.29%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-question-mark .la-user-round-question-mark__hook, .la-user-round-question-mark .la-user-round-question-mark__shoulders, .la-user-round-question-mark .la-user-round-question-mark__head { animation: none !important; } }
`

export function UserRoundQuestionMarkIcon({ size = 24, animate, className, ...props }: UserRoundQuestionMarkIconProps) {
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
      className={`la-user-round-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-round-question-mark__shoulders" d="M3 21a8 8 0 0 1 11.021-7.408" />
      <path d="M19.99 21H20" />
      <path className="la-user-round-question-mark__hook" pathLength={1} d="M20 17.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
      <circle className="la-user-round-question-mark__head" cx="11" cy="8" r="5" />
    </svg>
  )
}

export default UserRoundQuestionMarkIcon
