import type { SVGProps } from 'react'

export interface ShieldQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Is it safe? The dot jumps up to the hook and rolls it back; then the question is written out again, and the dot drops
// from its foot and lands, and the rim of the shield turns bold for a moment under it.
const css = `
.la-shield-question-mark:hover .la-shield-question-mark__rim, .la-shield-question-mark.la-on .la-shield-question-mark__rim { animation: la-shield-question-mark-rim 1s both; }
.la-shield-question-mark:hover .la-shield-question-mark__hook, .la-shield-question-mark.la-on .la-shield-question-mark__hook { animation: la-shield-question-mark-hook 1s both; }
.la-shield-question-mark:hover .la-shield-question-mark__dot, .la-shield-question-mark.la-on .la-shield-question-mark__dot { animation: la-shield-question-mark-dot 1s both; }
@keyframes la-shield-question-mark-rim {
  0%, 76% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { stroke-width: 3.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { stroke-width: 2; }
}
@keyframes la-shield-question-mark-hook {
  0%, 9% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { stroke-dasharray: 1.05 2; stroke-dashoffset: .88; animation-timing-function: linear; }
  32% { stroke-dasharray: 1.05 2; stroke-dashoffset: .88; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-shield-question-mark-dot {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; transform: translateY(-4px); animation-timing-function: steps(1, end); }
  10.1% { opacity: 0; transform: translateY(-4px); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77%, 100% { opacity: 1; transform: none; }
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
      <path className="la-shield-question-mark__hook" d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" pathLength={1} />
      <path className="la-shield-question-mark__dot" d="M12 17h.01" />
    </svg>
  )
}

export default ShieldQuestionMarkIcon
