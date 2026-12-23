import type { SVGProps } from 'react'

export interface Columns3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resizing the middle pane: both dividers are grabbed and dragged apart toward the walls, so the middle column is
// stretched wide, held, then pinched in until it is a thin strip, held, and eased back out to even thirds. The
// dividers' ends slide along the frame's top and bottom, and they always stay at least a unit clear of the walls
// and of each other.
const css = `
.la-columns-3:hover .la-columns-3__left, .la-columns-3.la-on .la-columns-3__left { animation: la-columns-3-left 1.2s both; }
.la-columns-3:hover .la-columns-3__right, .la-columns-3.la-on .la-columns-3__right { animation: la-columns-3-right 1.2s both; }
@keyframes la-columns-3-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 36% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  54%, 62% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-columns-3-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 36% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  54%, 62% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-3 .la-columns-3__left, .la-columns-3 .la-columns-3__right { animation: none !important; } }
`

export function Columns3Icon({ size = 24, animate, className, ...props }: Columns3IconProps) {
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
      className={`la-columns-3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-columns-3__left" d="M9 3v18" />
      <path className="la-columns-3__right" d="M15 3v18" />
    </svg>
  )
}

export default Columns3Icon
