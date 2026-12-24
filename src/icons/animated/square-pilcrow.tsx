import { type SVGProps } from 'react'

export interface SquarePilcrowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The paragraph mark set in type: its stems reel up and its bowl fills with ink, solid as printers cut it, then the
// two stems run down bold, one and two, and the ink runs back out.
const css = `
.la-square-pilcrow .la-square-pilcrow__fx-ink { opacity: 0; transform-box: view-box; transform-origin: 12px 9.5px; }
.la-square-pilcrow:hover .la-square-pilcrow__fx-ink, .la-square-pilcrow.la-on .la-square-pilcrow__fx-ink { animation: la-square-pilcrow-ink 1s both; }
.la-square-pilcrow:hover .la-square-pilcrow__stem-1, .la-square-pilcrow.la-on .la-square-pilcrow__stem-1 { animation: la-square-pilcrow-stem-1 1s both; }
.la-square-pilcrow:hover .la-square-pilcrow__stem-2, .la-square-pilcrow.la-on .la-square-pilcrow__stem-2 { animation: la-square-pilcrow-stem-2 1s both; }
@keyframes la-square-pilcrow-ink {
  0% { opacity: 0; transform: scaleX(.1); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { opacity: 1; transform: scaleX(.1); animation-timing-function: steps(1, end); }
  93.2%, 100% { opacity: 0; transform: scaleX(.1); }
}
@keyframes la-square-pilcrow-stem-1 {
  0% { stroke-width: 2px; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { stroke-width: 2px; stroke-dasharray: 0.52 2; animation-timing-function: linear; }
  26% { stroke-width: 2.5px; stroke-dasharray: 0.52 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 68% { stroke-width: 2.5px; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { stroke-width: 2px; stroke-dasharray: 1.05 2; }
}
@keyframes la-square-pilcrow-stem-2 {
  0% { stroke-width: 2px; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { stroke-width: 2px; stroke-dasharray: 0.1 2; animation-timing-function: linear; }
  37% { stroke-width: 2.5px; stroke-dasharray: 0.1 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 68% { stroke-width: 2.5px; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { stroke-width: 2px; stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-square-pilcrow .la-square-pilcrow__fx-ink, .la-square-pilcrow .la-square-pilcrow__stem-1, .la-square-pilcrow .la-square-pilcrow__stem-2 { animation: none !important; } }
`

export function SquarePilcrowIcon({ size = 24, animate, className, ...props }: SquarePilcrowIconProps) {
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
      className={`la-square-pilcrow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-pilcrow__fx-ink" fill="currentColor" stroke="none" d="M12 7H9.5a2.5 2.5 0 0 0 0 5H12z" />
      <path d="M12 12H9.5a2.5 2.5 0 0 1 0-5H17" />
      <path className="la-square-pilcrow__stem-1" pathLength={1} d="M12 7v10" />
      <path className="la-square-pilcrow__stem-2" pathLength={1} d="M16 7v10" />
    </svg>
  )
}

export default SquarePilcrowIcon
