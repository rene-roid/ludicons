import { type SVGProps, useId } from 'react'

export interface UserQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unknown user: the person drops out of view and the question mark takes their place, full size; then it goes back to
// its corner and the person comes up again, head first.
const css = `
.la-user-question-mark .la-user-question-mark__mark { transform-box: view-box; transform-origin: 19px 17px; }
.la-user-question-mark:hover .la-user-question-mark__mark, .la-user-question-mark.la-on .la-user-question-mark__mark { animation: la-user-question-mark-mark 1s both; }
.la-user-question-mark:hover .la-user-question-mark__head, .la-user-question-mark.la-on .la-user-question-mark__head { animation: la-user-question-mark-head 1s both; }
.la-user-question-mark:hover .la-user-question-mark__shoulders, .la-user-question-mark.la-on .la-user-question-mark__shoulders { animation: la-user-question-mark-shoulders 1s both; }
@keyframes la-user-question-mark-mark {
  0%, 11% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31%, 50% { transform: translate(-8px, -5px) scale(2.1); stroke-width: 1.15; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-user-question-mark-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17%, 61% { transform: translateY(20px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-user-question-mark-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17%, 65% { transform: translateY(20px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-question-mark .la-user-question-mark__mark, .la-user-question-mark .la-user-question-mark__head, .la-user-question-mark .la-user-question-mark__shoulders { animation: none !important; } }
`

export function UserQuestionMarkIcon({ size = 24, animate, className, ...props }: UserQuestionMarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-user-question-mark-floor-${uid}`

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
      <defs>
        <clipPath id={floorId}>
          <rect x="0" y="0" width="24" height="22" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${floorId})`}>
        <path className="la-user-question-mark__shoulders" d="M13.15 15H8a4 4 0 0 0-4 4v2" />
        <circle className="la-user-question-mark__head" cx="11" cy="7" r="4" />
      </g>
      <g className="la-user-question-mark__mark">
        <path d="M18.988 21h.01" />
        <path d="M19 17.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
      </g>
    </svg>
  )
}

export default UserQuestionMarkIcon
