import type { SVGProps } from 'react'

export interface MarginRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keep your distance: the box stretches out until it touches the right edge; then the margin inflates out of that
// edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of
// white space.
const css = `
.la-margin-right .la-margin-right__fx-right { opacity: 0; }
.la-margin-right:hover .la-margin-right__box, .la-margin-right.la-on .la-margin-right__box { animation: la-margin-right-box 1.15s both; }
.la-margin-right:hover .la-margin-right__fx-right, .la-margin-right.la-on .la-margin-right__fx-right { animation: la-margin-right-show-right 1.15s both; }
@keyframes la-margin-right-box {
  0% { x: 9px; y: 9px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.478% { x: 9px; y: 9px; width: 12px; height: 6px; animation-timing-function: linear; }
  31.304% { x: 9px; y: 9px; width: 12px; height: 6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { x: 5px; y: 9px; width: 5.5px; height: 6px; animation-timing-function: linear; }
  63.478% { x: 5px; y: 9px; width: 5.5px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348%, 100% { x: 9px; y: 9px; width: 6px; height: 6px; }
}
@keyframes la-margin-right-show-right {
  0% { opacity: 0; x: 20px; width: 2px; animation-timing-function: steps(1, end); }
  30.435% { opacity: 1; x: 20px; width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { opacity: 1; x: 13px; width: 9px; animation-timing-function: linear; }
  63.478% { opacity: 1; x: 13px; width: 9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348% { opacity: 1; x: 20px; width: 2px; animation-timing-function: steps(1, end); }
  84.435%, 100% { opacity: 0; x: 20px; width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-margin-right .la-margin-right__box, .la-margin-right .la-margin-right__fx-right { animation: none !important; } }
`

export function MarginRightIcon({ size = 24, animate, className, ...props }: MarginRightIconProps) {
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
      className={`la-margin-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin-right__box" x="9" y="9" width="6" height="6" rx="1" />
      <path d="M21 3v18" />
      <rect className="la-margin-right__fx-right" x="20" y="2" width="2" height="20" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default MarginRightIcon
