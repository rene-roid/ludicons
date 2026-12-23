import type { SVGProps } from 'react'

export interface MouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scrolled: one long flick of the wheel. The wheel mark rolls away down the mouse and comes round again from the top,
// twice, fast at first and then slowing to a stop exactly where it began, while the hand drags the mouse along a
// pixel. The travelling mark is a dash on a longer track; the real wheel is swapped back at the end.
const css = `
.la-mouse .la-mouse__fx-roll { opacity: 0; }
.la-mouse:hover .la-mouse__hand, .la-mouse.la-on .la-mouse__hand { animation: la-mouse-hand 1.1s both; }
.la-mouse:hover .la-mouse__wheel, .la-mouse.la-on .la-mouse__wheel { animation: la-mouse-wheel 1.1s steps(1, end) both; }
.la-mouse:hover .la-mouse__fx-roll, .la-mouse.la-on .la-mouse__fx-roll { animation: la-mouse-roll-show 1.1s steps(1, end) both, la-mouse-roll 1.1s both; }
@keyframes la-mouse-hand {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 34% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-mouse-wheel {
  0% { opacity: 1; }
  0.1% { opacity: 0; }
  97%, 100% { opacity: 1; }
}
@keyframes la-mouse-roll-show {
  0% { opacity: 0; }
  0.1% { opacity: 1; }
  97%, 100% { opacity: 0; }
}
@keyframes la-mouse-roll {
  0% { stroke-dasharray: 4 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .45, 1); }
  96%, 100% { stroke-dasharray: 4 9; stroke-dashoffset: -26; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse .la-mouse__hand, .la-mouse .la-mouse__wheel, .la-mouse .la-mouse__fx-roll { animation: none !important; } }
`

export function MouseIcon({ size = 24, animate, className, ...props }: MouseIconProps) {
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
      className={`la-mouse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mouse__hand">
        <rect x="5" y="2" width="14" height="20" rx="7" />
        <path className="la-mouse__wheel" d="M12 6v4" />
        <path className="la-mouse__fx-roll" d="M12 6v12" />
      </g>
    </svg>
  )
}

export default MouseIcon
