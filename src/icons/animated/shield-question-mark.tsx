import { useId, type SVGProps } from 'react'

export interface ShieldQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Safe or not? The shield rolls through its answers like a slot machine, a check, then an X, and still lands on the
// question mark.
const css = `
.la-shield-question-mark .la-shield-question-mark__fx-answer { opacity: 0; }
.la-shield-question-mark:hover .la-shield-question-mark__reel, .la-shield-question-mark.la-on .la-shield-question-mark__reel { animation: la-shield-question-mark-reel 1.2s both; }
.la-shield-question-mark:hover .la-shield-question-mark__fx-answer, .la-shield-question-mark.la-on .la-shield-question-mark__fx-answer { animation: la-shield-question-mark-fx-answer 1.2s steps(1, end) both; }
@keyframes la-shield-question-mark-reel {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20%, 34% { transform: translateY(-18px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51%, 65% { transform: translateY(-36px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86% { transform: translateY(-54px); animation-timing-function: steps(1, end); }
  88%, 100% { transform: none; }
}
@keyframes la-shield-question-mark-fx-answer {
  0% { opacity: 0; }
  3% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-question-mark .la-shield-question-mark__reel, .la-shield-question-mark .la-shield-question-mark__fx-answer { animation: none !important; } }
`

export function ShieldQuestionMarkIcon({ size = 24, animate, className, ...props }: ShieldQuestionMarkIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-shield-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shield-question-mark-clip-${id}`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g clipPath={`url(#la-shield-question-mark-clip-${id})`}>
        <g className="la-shield-question-mark__reel">
          <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
          <path d="M12 17h.01" />
          <path className="la-shield-question-mark__fx-answer" d="m9 30 2 2 4-4" />
          <path className="la-shield-question-mark__fx-answer" d="m14.5 45.5-5 5" />
          <path className="la-shield-question-mark__fx-answer" d="m9.5 45.5 5 5" />
          <path className="la-shield-question-mark__fx-answer" d="M9 63.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
          <path className="la-shield-question-mark__fx-answer" d="M12 71h.01" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldQuestionMarkIcon
