import type { SVGProps } from 'react'

export interface MarginLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keep your distance: the box stretches out until it touches the left edge; then the margin inflates out of that
// edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of
// white space.
const css = `
.la-margin-left .la-margin-left__fx-left { opacity: 0; }
.la-margin-left:hover .la-margin-left__box, .la-margin-left.la-on .la-margin-left__box { animation: la-margin-left-box 1.15s both; }
.la-margin-left:hover .la-margin-left__fx-left, .la-margin-left.la-on .la-margin-left__fx-left { animation: la-margin-left-show-left 1.15s both; }
@keyframes la-margin-left-box {
  0% { x: 9px; y: 9px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.478% { x: 3px; y: 9px; width: 12px; height: 6px; animation-timing-function: linear; }
  31.304% { x: 3px; y: 9px; width: 12px; height: 6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { x: 13.5px; y: 9px; width: 5.5px; height: 6px; animation-timing-function: linear; }
  63.478% { x: 13.5px; y: 9px; width: 5.5px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348%, 100% { x: 9px; y: 9px; width: 6px; height: 6px; }
}
@keyframes la-margin-left-show-left {
  0% { opacity: 0; x: 2px; width: 2px; animation-timing-function: steps(1, end); }
  30.435% { opacity: 1; x: 2px; width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { opacity: 1; x: 2px; width: 9px; animation-timing-function: linear; }
  63.478% { opacity: 1; x: 2px; width: 9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348% { opacity: 1; x: 2px; width: 2px; animation-timing-function: steps(1, end); }
  84.435%, 100% { opacity: 0; x: 2px; width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-margin-left .la-margin-left__box, .la-margin-left .la-margin-left__fx-left { animation: none !important; } }
`

export function MarginLeftIcon({ size = 24, animate, className, ...props }: MarginLeftIconProps) {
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
      className={`la-margin-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin-left__box" x="9" y="9" width="6" height="6" rx="1" />
      <path d="M3 3v18" />
      <rect className="la-margin-left__fx-left" x="2" y="2" width="2" height="20" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default MarginLeftIcon
