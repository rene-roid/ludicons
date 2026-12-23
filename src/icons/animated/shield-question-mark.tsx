import type { SVGProps } from 'react'

export interface ShieldQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The question mark cocks its head one way as the shield leans back, and the other way as it bashes forward, then
// straightens up.
const css = `
.la-shield-question-mark .la-shield-question-mark__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-question-mark .la-shield-question-mark__mark { transform-box: view-box; transform-origin: 12px 17px; }
.la-shield-question-mark:hover .la-shield-question-mark__guard, .la-shield-question-mark.la-on .la-shield-question-mark__guard { animation: la-shield-question-mark-guard 1s both; }
.la-shield-question-mark:hover .la-shield-question-mark__mark, .la-shield-question-mark.la-on .la-shield-question-mark__mark { animation: la-shield-question-mark-wonder 1s both; }
@keyframes la-shield-question-mark-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-question-mark-wonder {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 58% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-question-mark .la-shield-question-mark__guard, .la-shield-question-mark .la-shield-question-mark__mark { animation: none !important; } }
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
      <g className="la-shield-question-mark__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <g className="la-shield-question-mark__mark">
          <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
          <path d="M12 17h.01" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldQuestionMarkIcon
