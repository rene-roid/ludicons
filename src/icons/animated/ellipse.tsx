import type { SVGProps } from 'react'

export interface EllipseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolled over: it leans back, heaves itself up onto its narrow end, balances there a beat, then topples over onto its
// other side and lands with a thud.
const css = `
.la-ellipse .la-ellipse__oval { transform-box: view-box; transform-origin: 12px 12px; }
.la-ellipse:hover .la-ellipse__oval, .la-ellipse.la-on .la-ellipse__oval { animation: la-ellipse-roll 1.05s both; }
@keyframes la-ellipse-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  15% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  45% { transform: rotate(88deg); animation-timing-function: linear; }
  54% { transform: rotate(93deg); animation-timing-function: cubic-bezier(.6, 0, 1, .65); }
  78%, 83% { transform: translateY(2.5px) rotate(180deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  97%, 99% { transform: rotate(180deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ellipse .la-ellipse__oval { animation: none !important; } }
`

export function EllipseIcon({ size = 24, animate, className, ...props }: EllipseIconProps) {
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
      className={`la-ellipse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <ellipse className="la-ellipse__oval" cx="12" cy="12" rx="10" ry="6" />
    </svg>
  )
}

export default EllipseIcon
