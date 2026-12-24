import type { SVGProps } from 'react'

export interface UserQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Who is it? The person fades to a dashed outline that turns slowly round the head while the question mark is written again
// from the top; then the dashes close up into a person.
const css = `
.la-user-question-mark:hover .la-user-question-mark__hook, .la-user-question-mark.la-on .la-user-question-mark__hook { animation: la-user-question-mark-hook 1.05s both; }
.la-user-question-mark:hover .la-user-question-mark__shoulders, .la-user-question-mark.la-on .la-user-question-mark__shoulders { animation: la-user-question-mark-shoulders 1.05s both; }
.la-user-question-mark:hover .la-user-question-mark__head, .la-user-question-mark.la-on .la-user-question-mark__head { animation: la-user-question-mark-head 1.05s both; }
@keyframes la-user-question-mark-hook {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  16.29% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  21.9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-question-mark-shoulders {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  3.81% { stroke-width: 2; stroke-dasharray: 4.478 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 62.86% { stroke-width: 1.4; stroke-dasharray: 1.5 2.978; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19% { stroke-width: 2; stroke-dasharray: 4.478 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  96.29%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-question-mark-head {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  3.81% { stroke-width: 2; stroke-dasharray: 5.027 0; stroke-dashoffset: -1.257; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05% { stroke-width: 1.4; stroke-dasharray: 1.4 3.627; stroke-dashoffset: -3.07; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62.86% { stroke-width: 1.4; stroke-dasharray: 1.4 3.627; stroke-dashoffset: -8.097; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19% { stroke-width: 2; stroke-dasharray: 5.027 0; stroke-dashoffset: -6.284; animation-timing-function: steps(1, end); }
  96.29%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-question-mark .la-user-question-mark__hook, .la-user-question-mark .la-user-question-mark__shoulders, .la-user-question-mark .la-user-question-mark__head { animation: none !important; } }
`

export function UserQuestionMarkIcon({ size = 24, animate, className, ...props }: UserQuestionMarkIconProps) {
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
      className={`la-user-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-question-mark__shoulders" d="M13.15 15H8a4 4 0 0 0-4 4v2" />
      <path d="M18.988 21h.01" />
      <path className="la-user-question-mark__hook" pathLength={1} d="M19 17.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
      <circle className="la-user-question-mark__head" cx="11" cy="7" r="4" />
    </svg>
  )
}

export default UserQuestionMarkIcon
