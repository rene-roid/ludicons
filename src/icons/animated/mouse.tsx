import { type SVGProps } from 'react'

export interface MouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scrolled: the wheel swells a little and is rolled down through the body until it is out of sight, and the next
// turn of it comes in at the top and slows down in its place.
const css = `
.la-mouse .la-mouse__fx-roll { opacity: 0; }
.la-mouse:hover .la-mouse__wheel, .la-mouse.la-on .la-mouse__wheel { animation: la-mouse-wheel 0.82s both; }
.la-mouse:hover .la-mouse__fx-roll, .la-mouse.la-on .la-mouse__fx-roll { animation: la-mouse-roll 0.82s both; }
@keyframes la-mouse-wheel {
  0% { opacity: 0; stroke-width: 0px; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  48.78% { opacity: 1; stroke-width: 0px; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  96.34%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 4.2 40; stroke-dashoffset: 0; }
}
@keyframes la-mouse-roll {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 4 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.63% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 4 40; stroke-dashoffset: -0.4; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  40.24% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 3 40; stroke-dashoffset: -9; animation-timing-function: linear; }
  52.44% { opacity: 1; stroke-width: 0px; stroke-dasharray: 0.01 40; stroke-dashoffset: -11.8; animation-timing-function: steps(1, end); }
  52.56%, 100% { opacity: 0; stroke-width: 0px; stroke-dasharray: 0.01 40; stroke-dashoffset: -11.8; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse .la-mouse__wheel, .la-mouse .la-mouse__fx-roll { animation: none !important; } }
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
      <rect x="5" y="2" width="14" height="20" rx="7" />
      <path className="la-mouse__wheel" d="M12 6v4" />
      <path className="la-mouse__fx-roll" d="M12 6v12" />
    </svg>
  )
}

export default MouseIcon
