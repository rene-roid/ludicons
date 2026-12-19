import type { SVGProps } from 'react'

export interface CircleQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Huh?: the hook perks up off its dot, then slowly leans its head far over to the left, turning about the dot,
// wondering, holds it there, and drops back upright onto the dot. It turns at its own size (any growth reads as a zoom),
// and every part of it stays well clear of the ring.
const css = `
.la-circle-question-mark .la-circle-question-mark__hook { transform-box: view-box; transform-origin: 12px 17px; }
.la-circle-question-mark:hover .la-circle-question-mark__hook, .la-circle-question-mark.la-on .la-circle-question-mark__hook { animation: la-circle-question-mark-ponder 1.1s both; }
@keyframes la-circle-question-mark-ponder {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  42%, 64% { transform: translateY(-.9px) rotate(-28deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-question-mark .la-circle-question-mark__hook { animation: none !important; } }
`

export function CircleQuestionMarkIcon({ size = 24, animate, className, ...props }: CircleQuestionMarkIconProps) {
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
      className={`la-circle-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-question-mark__hook" d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
      <path d="M12 17h.01" />
    </svg>
  )
}

export default CircleQuestionMarkIcon
