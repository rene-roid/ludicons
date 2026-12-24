import { type SVGProps } from 'react'

export interface ShieldQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Is it safe? The dot rises to the hook and the hook rolls back; then the question is written out again, the dot
// drops from its foot, and the rim of the shield firms up softly as it lands.
const css = `
.la-shield-question-mark:hover .la-shield-question-mark__rim, .la-shield-question-mark.la-on .la-shield-question-mark__rim { animation: la-shield-question-mark-rim 1s both; }
.la-shield-question-mark:hover .la-shield-question-mark__hook, .la-shield-question-mark.la-on .la-shield-question-mark__hook { animation: la-shield-question-mark-hook 1s both; }
.la-shield-question-mark:hover .la-shield-question-mark__dot, .la-shield-question-mark.la-on .la-shield-question-mark__dot { animation: la-shield-question-mark-dot 1s both; }
@keyframes la-shield-question-mark-rim {
  0%, 64% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78% { stroke-width: 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { stroke-width: 2; }
}
@keyframes la-shield-question-mark-hook {
  0%, 8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shield-question-mark-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11%, 54% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  69%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-question-mark .la-shield-question-mark__rim, .la-shield-question-mark .la-shield-question-mark__hook, .la-shield-question-mark .la-shield-question-mark__dot { animation: none !important; } }
`

export function ShieldQuestionMarkIcon({ size = 24, animate, className, ...props }: ShieldQuestionMarkIconProps) {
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
      <path className="la-shield-question-mark__rim" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path className="la-shield-question-mark__hook" pathLength={1} d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
      <path className="la-shield-question-mark__dot" d="M12 17h.01" />
    </svg>
  )
}

export default ShieldQuestionMarkIcon
